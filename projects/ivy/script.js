/* ============================================================
   АЙВИ — скролл-логика.
   Правила из development-standards:
   - pin-высоты в пикселях через JS (Правило 4.1), пересчёт только по ширине (4.2)
   - scroll-обработчик через rAF + флаг + passive (1.4)
   - метрики кэшируются, пересчёт в resize (1.3)
   - прелоадер блокирует скролл и ждёт готовности hero-картинки (Раздел 5)
   ============================================================ */
document.documentElement.classList.add('is-loading');

(function () {
  'use strict';

  // ---------- утилиты ----------
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = t => t * t * (3 - 2 * t);            // smoothstep
  const lerp = (a, b, t) => a + (b - a) * t;
  // интерполяция HEX-цвета
  function hexLerp(h1, h2, t) {
    const c = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
    const [r1, g1, b1] = c(h1), [r2, g2, b2] = c(h2);
    return `rgb(${Math.round(lerp(r1, r2, t))},${Math.round(lerp(g1, g2, t))},${Math.round(lerp(b1, b2, t))})`;
  }

  // ---------- элементы ----------
  const nav = document.getElementById('nav');
  const hero = document.getElementById('hero');
  const heroSticky = hero.querySelector('.hero__sticky');
  const heroContent = document.getElementById('hero-content');
  const heroVideo = document.getElementById('hero-video');
  const heroBubbles = document.getElementById('hero-bubbles');
  const scrollhint = document.getElementById('scrollhint');
  const chat = document.getElementById('chat');
  const chatCard = document.getElementById('chat-card');
  const chatCaption = document.getElementById('chat-caption');
  const bubbles = Array.from(document.querySelectorAll('.chat__body [data-b]'));

  const CHAT_MULT = () => (window.matchMedia('(max-width:820px)').matches ? 2.8 : 3.0);

  // пиксельные высоты в пикселях, а не в svh (Правило 4.1) + кэш метрик
  let heroPx = 0, chatPinPx = 0, lastWidth = 0;

  function setPinHeights() {
    const vh = window.innerHeight;
    heroPx = vh;                        // герой — ровно один экран
    chatPinPx = Math.round(vh * CHAT_MULT());
    hero.style.height = heroPx + 'px';
    chat.style.height = chatPinPx + 'px';
    lastWidth = window.innerWidth;
  }

  const BLUE = '#a8c5d1';
  const WHITE = '#ffffff';

  // пороги показа реплик чата (в шкале прогресса секции чата)
  const BUBBLE_AT = [0.10, 0.19, 0.29, 0.40, 0.52];
  const CAPTION_AT = 0.62;

  // ---------- главный апдейт ----------
  function update() {
    const scrollY = window.scrollY;
    const vh = window.innerHeight;

    // --- ШАПКА: уплотняется после первого экрана ---
    nav.classList.toggle('nav--solid', scrollY > 50);

    // === СЕКЦИЯ 1 — ГЕРОЙ ===
    // герой не пиннится: прогресс = сколько экрана уже пролистали
    const hp = clamp(scrollY / Math.max(1, heroPx * 0.85), 0, 1);
    // видео (робот) масштабируется вглубь и тает — «робот уезжает»
    heroVideo.style.transform = `scale(${1 - hp * 0.32})`;
    heroVideo.style.opacity = String(1 - smooth(clamp(hp / 0.92, 0, 1)));
    // текст слегка уезжает вверх и тает
    heroContent.style.transform = `translateY(${-hp * 40}px) scale(${1 - hp * 0.06})`;
    const heroFade = 1 - smooth(clamp(hp / 0.72, 0, 1));
    heroContent.style.opacity = String(heroFade);
    if (heroBubbles) heroBubbles.style.opacity = String(heroFade);   // реплики тают вместе с текстом
    // фон под видео плавно светлеет голубой → белый
    heroSticky.style.backgroundColor = hexLerp(BLUE, WHITE, smooth(clamp(hp / 0.9, 0, 1)));
    // подсказка «листайте» быстро исчезает
    if (scrollhint) scrollhint.style.opacity = String(clamp(1 - hp * 5, 0, 1));

    // === СЕКЦИЯ 2 — ЧАТ ===
    const chatTop = chat.getBoundingClientRect().top;      // 0 когда sticky стартует
    const cp = clamp(-chatTop / Math.max(1, chatPinPx - vh), 0, 1);
    // Появление привязано к подходу секции снизу (chatTop), а не к cp — карточка
    // всплывает ещё пока секция въезжает, поэтому белого экрана почти нет.
    // Скорость появления прежняя (окно ~0.42vh).
    const appear = clamp((vh * 0.42 - chatTop) / (vh * 0.42), 0, 1);
    let cScale, cOpacity, cY = 0;
    if (cp > 0.74) {                                       // уход
      const t = smooth((cp - 0.74) / 0.26);
      cScale = lerp(1, 0.9, t); cOpacity = 1 - t; cY = lerp(0, -50, t);
    } else {                                               // появление + удержание
      const t = smooth(appear);
      cScale = lerp(0.9, 1, t); cOpacity = t;
    }
    chatCard.style.transform = `translateY(${cY}px) scale(${cScale})`;
    chatCard.style.opacity = String(cOpacity);
    // последовательный показ реплик
    bubbles.forEach((b, i) => b.classList.toggle('is-shown', cp >= BUBBLE_AT[i]));
    if (chatCaption) chatCaption.classList.toggle('is-shown', cp >= CAPTION_AT);
  }

  // ---------- rAF-обёртка (Правило 1.4) ----------
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => { update(); ticking = false; });
      ticking = true;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---------- resize: пересчёт pin только при смене ширины (Правило 4.2) ----------
  let resizeTimer;
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth !== lastWidth) setPinHeights();
      update();
    }, 100);
  }
  window.addEventListener('resize', onResize);

  // ---------- плавный скролл по якорям (точечно, не глобально — Правило 1.2) ----------
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ============================================================
  // Прелоадер (Раздел 5): ждём load + шрифты + декод hero-картинки
  // ============================================================
  const fill = document.getElementById('preloader-fill');

  function setProgress(r) { if (fill) fill.style.width = Math.round(r * 100) + '%'; }

  // ждём постер героя (первый кадр видно сразу), само видео догрузится в фоне
  function waitHeroImage() {
    return new Promise(res => {
      const img = new Image();
      img.onload = res; img.onerror = res;
      img.src = 'assets/hero-poster.jpg';
      if (img.complete) res();
    });
  }

  async function waitForReady() {
    let done = 0; const total = 3;
    const tick = () => setProgress(++done / total);
    await Promise.all([
      new Promise(r => (document.readyState === 'complete' ? r() : window.addEventListener('load', r, { once: true }))).then(tick),
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(tick),
      waitHeroImage().then(tick),
    ]);
  }

  function hidePreloader() {
    const el = document.getElementById('preloader');
    document.documentElement.classList.remove('is-loading');
    startEntrance();                       // запустить анимацию появления + печатную машинку
    if (!el) return;
    el.classList.add('is-hidden');
    el.addEventListener('transitionend', () => el.remove(), { once: true });
  }

  // --- анимация появления (вариант 8) + печатная машинка (вариант 7) ---
  let entranceStarted = false;
  function startEntrance() {
    if (entranceStarted) return;
    entranceStarted = true;
    hero.classList.add('is-ready');
    startTypewriter();
  }
  function startTypewriter() {
    const el = document.getElementById('tw');
    if (!el) return;
    const P = ['— Доставите к пятнице?', '— Есть ли рассрочка?', '— Подберёте размер?', '— Работаете в выходные?'];
    let pi = 0, ci = 0, del = false;
    (function tick() {
      const w = P[pi];
      el.textContent = w.slice(0, ci);
      if (!del) { ci++; if (ci > w.length) { del = true; return setTimeout(tick, 1500); } }
      else { ci--; if (ci < 0) { del = false; pi = (pi + 1) % P.length; ci = 0; } }
      setTimeout(tick, del ? 40 : 70);
    })();
  }

  async function init() {
    setPinHeights();
    update();
    // fail-safe: не зависнуть навсегда (Правило 5.3)
    await Promise.race([waitForReady(), new Promise(r => setTimeout(r, 8000))]);
    setPinHeights();     // догнать финальный layout (Правило 4.5)
    update();
    hidePreloader();
  }

  // bfcache-возврат — мгновенно снять прелоадер (Правило 5.5)
  window.addEventListener('pageshow', e => {
    if (e.persisted) {
      const el = document.getElementById('preloader');
      if (el) el.remove();
      document.documentElement.classList.remove('is-loading');
      startEntrance(); setPinHeights(); update();
    }
  });

  init();
})();
