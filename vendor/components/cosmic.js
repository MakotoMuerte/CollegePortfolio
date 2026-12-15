/* Cosmic Button — анимация и поведение. Без зависимостей.
   Подключи после разметки. Сам находит все элементы с классом bd-cosmic (и появившиеся позже).
   Вручную: SGX.cosmic.mount(element) */
(() => {
  const SEL = '.bd-cosmic';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function mount(btn) {
    if (btn.__bdCosmic) return; btn.__bdCosmic = true;
    // разметка: текст кнопки → в span, звёздное небо → canvas под ним
    const cvs = document.createElement('canvas'); cvs.className = 'bd-cosmic__sky'; cvs.setAttribute('aria-hidden', 'true');
    btn.prepend(cvs);
    const ctx = cvs.getContext('2d');

    let W = 0, H = 0, DPR = 1;
    function resize() {
      const r = btn.getBoundingClientRect();
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cvs.width = W * DPR; cvs.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    resize();
    new ResizeObserver(() => { resize(); seed(); }).observe(btn);

    // ---- stars ----
    const N = Math.round(Math.max(60, Math.min(240, (W * H) / 170)));   // плотность звёзд под размер кнопки
    let stars = [];
    function seed() {
      stars = Array.from({ length: N }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        z: .25 + Math.random() * .75,        // depth: near stars are bigger/faster
        vx: 0, vy: 0,
        tw: Math.random() * Math.PI * 2,     // twinkle phase
        hue: Math.random() < .18 ? 265 : (Math.random() < .3 ? 210 : 0),
        px: 0, py: 0
      }));
      stars.forEach(s => { s.px = s.x; s.py = s.y; });
    }
    seed();

    // ---- state ----
    let live = 0, liveTarget = 0;      // overall intensity 0..1
    let warp = 0, warpTarget = 0;      // hyperspace on press
    let reveal = 0;                    // radius of the "big bang" reveal
    let origin = { x: W / 2, y: H / 2 };
    let ptr = { x: W / 2, y: H / 2, in: false };
    let neb = { x: W / 2, y: H / 2 };  // nebula lags behind cursor
    let comet = null, nextComet = 0;
    let running = false, last = 0, t = 0;

    function local(e) {
      const r = btn.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    function enter(p) {
      origin = p || { x: W / 2, y: H / 2 };
      ptr.x = origin.x; ptr.y = origin.y; ptr.in = !!p;
      neb.x = origin.x; neb.y = origin.y;
      reveal = 0;
      liveTarget = 1;
      btn.classList.add('is-live');
      nextComet = t + 0.6;
      start();
    }
    function leave() {
      liveTarget = 0; warpTarget = 0; ptr.in = false;
      btn.classList.remove('is-live', 'is-pressed');
      start();
    }

    btn.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') enter(local(e)); });
    btn.addEventListener('pointerleave', leave);
    btn.addEventListener('pointermove', e => { const p = local(e); ptr.x = p.x; ptr.y = p.y; ptr.in = true; });
    btn.addEventListener('pointerdown', e => {
      if (liveTarget === 0) enter(local(e));
      warpTarget = 1; btn.classList.add('is-pressed');
    });
    addEventListener('pointerup', () => {
      warpTarget = 0; btn.classList.remove('is-pressed');
    });
    btn.addEventListener('focus', () => { if (btn.matches(':focus-visible')) enter(null); });
    btn.addEventListener('blur', leave);

    function start() {
      if (running) return;
      running = true; last = performance.now();
      requestAnimationFrame(frame);
    }

    function spawnComet() {
      const fromLeft = Math.random() < .5;
      comet = {
        x: fromLeft ? -20 : W + 20,
        y: Math.random() * H * .6,
        vx: (fromLeft ? 1 : -1) * (260 + Math.random() * 160),
        vy: 40 + Math.random() * 60,
        life: 1
      };
    }

    function frame(now) {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now; t += dt;

      live += (liveTarget - live) * (liveTarget ? 4.5 : 6) * dt;
      warp += (warpTarget - warp) * (warpTarget ? 5 : 3) * dt;
      const maxR = Math.hypot(W, H);
      if (liveTarget) reveal += (maxR * 1.1 - reveal) * 3.2 * dt;

      // nebula follows the pointer with a lag
      const tx = ptr.in ? ptr.x : W / 2, ty = ptr.in ? ptr.y : H / 2;
      neb.x += (tx - neb.x) * 3 * dt;
      neb.y += (ty - neb.y) * 3 * dt;

      ctx.clearRect(0, 0, W, H);

      if (live > 0.002) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, live * 1.15);

        // deep space base
        const g = ctx.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, '#050716');
        g.addColorStop(.55, '#0b1240');
        g.addColorStop(1, '#170a3a');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

        // nebula clouds
        const n1 = ctx.createRadialGradient(neb.x, neb.y, 0, neb.x, neb.y, H * 1.4);
        n1.addColorStop(0, 'rgba(110,120,255,.55)');
        n1.addColorStop(.4, 'rgba(120,70,255,.22)');
        n1.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = n1; ctx.fillRect(0, 0, W, H);
        const ox = W - neb.x, oy = H - neb.y;
        const n2 = ctx.createRadialGradient(ox, oy, 0, ox, oy, H * 1.1);
        n2.addColorStop(0, 'rgba(60,190,255,.18)');
        n2.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = n2; ctx.fillRect(0, 0, W, H);

        // pointer event-horizon: a tiny dark core with a bright rim
        if (ptr.in && warp < .5) {
          const core = ctx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, 26);
          core.addColorStop(0, 'rgba(2,3,12,.75)');
          core.addColorStop(.45, 'rgba(2,3,12,.25)');
          core.addColorStop(.62, 'rgba(170,180,255,.22)');
          core.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = core; ctx.fillRect(0, 0, W, H);
        }

        // stars
        const cx = W / 2, cy = H / 2;
        for (const s of stars) {
          s.px = s.x; s.py = s.y;

          // idle drift (parallax)
          let ax = -14 * s.z, ay = 0;

          // gravity + swirl around pointer
          if (ptr.in && !reduce) {
            const dx = ptr.x - s.x, dy = ptr.y - s.y;
            const d2 = dx * dx + dy * dy + 180;
            const f = 9000 * s.z / d2;
            const d = Math.sqrt(d2);
            ax += (dx / d) * f * (1 - warp) + (-dy / d) * f * .9;
            ay += (dy / d) * f * (1 - warp) + (dx / d) * f * .9;
          }

          // hyperspace: push out from center
          if (warp > .01) {
            const dx = s.x - cx, dy = s.y - cy;
            const d = Math.hypot(dx, dy) + 1;
            const k = 1400 * warp * s.z;
            ax += dx / d * k; ay += dy / d * k;
          }

          s.vx = (s.vx + ax * dt) * Math.pow(.18, dt);
          s.vy = (s.vy + ay * dt) * Math.pow(.18, dt);
          if (reduce) { s.vx = -6 * s.z; s.vy = 0; }
          s.x += s.vx * dt; s.y += s.vy * dt;

          // wrap: in warp, respawn near the center so the tunnel keeps flowing
          if (s.x < -8 || s.x > W + 8 || s.y < -8 || s.y > H + 8) {
            if (warp > .3) {
              s.x = cx + (Math.random() - .5) * 40; s.y = cy + (Math.random() - .5) * 16;
              s.vx = s.vy = 0;
            } else {
              if (s.x < -8) s.x = W + 6; else if (s.x > W + 8) s.x = -6;
              if (s.y < -8) s.y = H + 6; else if (s.y > H + 8) s.y = -6;
            }
            s.px = s.x; s.py = s.y;
          }

          // reveal mask: stars appear in an expanding wave from where you entered
          const rd = Math.hypot(s.x - origin.x, s.y - origin.y);
          const m = liveTarget ? Math.max(0, Math.min(1, (reveal - rd) / 30)) : 1;
          if (m <= 0) continue;

          const tw = .55 + .45 * Math.sin(t * (1.5 + s.z * 2.5) + s.tw);
          const a = m * tw * (0.35 + s.z * .65);
          const r = .35 + s.z * 1.25;
          const col = s.hue === 265 ? `rgba(200,170,255,${a})`
                    : s.hue === 210 ? `rgba(170,215,255,${a})`
                    : `rgba(255,255,255,${a})`;

          const speed = Math.hypot(s.vx, s.vy);
          if (speed > 60) {
            // streak
            const len = Math.min(speed * .045, 60);
            ctx.strokeStyle = col;
            ctx.lineWidth = r * 1.1;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(s.x - s.vx / speed * len, s.y - s.vy / speed * len);
            ctx.stroke();
          } else {
            ctx.fillStyle = col;
            ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, Math.PI * 2); ctx.fill();
            if (s.z > .85) { // glints on the nearest stars
              ctx.fillStyle = `rgba(190,200,255,${a * .18})`;
              ctx.beginPath(); ctx.arc(s.x, s.y, r * 3.2, 0, Math.PI * 2); ctx.fill();
            }
          }
        }

        // reveal shockwave ring
        if (liveTarget && reveal < maxR * 1.05) {
          const ringA = Math.max(0, 1 - reveal / maxR) * .6;
          ctx.strokeStyle = `rgba(170,185,255,${ringA})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(origin.x, origin.y, reveal, 0, Math.PI * 2); ctx.stroke();
        }

        // shooting star
        if (!reduce && liveTarget && t > nextComet && !comet) {
          spawnComet(); nextComet = t + 1.8 + Math.random() * 2.5;
        }
        if (comet) {
          comet.x += comet.vx * dt; comet.y += comet.vy * dt;
          const sp = Math.hypot(comet.vx, comet.vy);
          const tail = ctx.createLinearGradient(comet.x, comet.y,
            comet.x - comet.vx / sp * 70, comet.y - comet.vy / sp * 70);
          tail.addColorStop(0, 'rgba(255,255,255,.95)');
          tail.addColorStop(1, 'rgba(140,150,255,0)');
          ctx.strokeStyle = tail; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(comet.x, comet.y);
          ctx.lineTo(comet.x - comet.vx / sp * 70, comet.y - comet.vy / sp * 70); ctx.stroke();
          if (comet.x < -100 || comet.x > W + 100 || comet.y > H + 40) comet = null;
        }

        // warp flash
        if (warp > .02) {
          const f = ctx.createRadialGradient(cx, cy, 0, cx, cy, W * .6);
          f.addColorStop(0, `rgba(200,210,255,${warp * .35})`);
          f.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = f; ctx.fillRect(0, 0, W, H);
        }

        ctx.restore();
      }

      if (liveTarget === 0 && live < 0.002) {
        live = 0; running = false; ctx.clearRect(0, 0, W, H); comet = null;
        return;
      }
      requestAnimationFrame(frame);
    }
  }

  const scan = root => { if (root.matches && root.matches(SEL)) mount(root); if (root.querySelectorAll) root.querySelectorAll(SEL).forEach(mount); };
  const boot = () => {
    scan(document);
    new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && scan(n))))
      .observe(document.documentElement, { childList: true, subtree: true });
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', boot) : boot();
  window.SGX = window.SGX || {};
  window.SGX.cosmic = { mount };
})();
