(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sticky nav shadow ---------- */
  var nav = document.getElementById('nav');
  function onScroll() {
    if (window.scrollY > 8) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Burger ---------- */
  var burger = document.getElementById('burger');
  var navLinks = document.getElementById('navLinks');
  function closeMenu() {
    burger.classList.remove('is-open');
    navLinks.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }
  burger.addEventListener('click', function () {
    var open = burger.classList.toggle('is-open');
    navLinks.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  navLinks.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') closeMenu();
  });

  /* ---------- Kinetic hero word ---------- */
  var kinetic = document.getElementById('kinetic');
  if (kinetic) {
    var word = kinetic.textContent;
    kinetic.textContent = '';
    for (var i = 0; i < word.length; i++) {
      var s = document.createElement('span');
      s.className = 'kchar';
      s.textContent = word[i];
      s.style.transitionDelay = (0.35 + i * 0.045) + 's';
      kinetic.appendChild(s);
    }
    requestAnimationFrame(function () { kinetic.classList.add('is-in'); });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll('[data-reveal]');
  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var groups = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var parent = el.parentElement;
        var sibs = Array.prototype.slice.call(parent.querySelectorAll(':scope > [data-reveal]'));
        var idx = sibs.indexOf(el);
        el.style.transitionDelay = (Math.max(0, idx) * 0.08) + 's';
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Count up ---------- */
  function formatNum(n) {
    return n.toLocaleString('ru-RU').replace(/,/g, ' ');
  }
  var counters = document.querySelectorAll('.count');
  function runCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduced) { el.textContent = formatNum(target) + suffix; return; }
    var dur = 1800, start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatNum(Math.floor(eased * target)) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = formatNum(target) + suffix;
    }
    requestAnimationFrame(tick);
  }
  if (counters.length) {
    if (!('IntersectionObserver' in window)) {
      counters.forEach(runCount);
    } else {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (c) { cio.observe(c); });
    }
  }

  /* ---------- Hero live transcript + tasks ---------- */
  var transcript = document.getElementById('transcript');
  var tasks = document.getElementById('tasks');
  if (transcript && !reduced) {
    var script = [
      { spk: 'Анна К.', cls: '', text: 'Давайте зафиксируем цели на спринт.' },
      { spk: 'Максим С.', cls: 'spk-g', text: 'Беру макет главной, покажу к пятнице.' },
      { spk: 'Игорь Д.', cls: 'spk-o', text: 'Согласую бюджет с финотделом.' },
      { spk: 'Анна К.', cls: '', text: 'Отлично, тогда расходимся по задачам.' }
    ];
    var taskItems = tasks ? Array.prototype.slice.call(tasks.querySelectorAll('[data-task]')) : [];
    var line = 0, timer = null;

    function typeLine(item, done) {
      var el = document.createElement('div');
      el.className = 't-line ' + item.cls;
      var spk = document.createElement('span');
      spk.className = 't-spk';
      spk.textContent = item.spk;
      var p = document.createElement('p');
      var caret = document.createElement('span');
      caret.className = 'caret';
      p.appendChild(caret);
      el.appendChild(spk);
      el.appendChild(p);
      transcript.appendChild(el);
      // keep only last 4 lines visible
      while (transcript.children.length > 4) transcript.removeChild(transcript.firstChild);

      var chars = item.text.split(''), ci = 0;
      var type = setInterval(function () {
        if (ci < chars.length) {
          caret.insertAdjacentText('beforebegin', chars[ci]);
          ci++;
        } else {
          clearInterval(type);
          caret.remove();
          done();
        }
      }, 34);
    }

    function markTask(idx) {
      if (idx < taskItems.length) taskItems[idx].classList.add('is-done');
    }

    function loop() {
      var item = script[line % script.length];
      typeLine(item, function () {
        // check a task roughly in sync with lines 1..3
        var li = line % script.length;
        if (li >= 1 && li <= 3) markTask(li - 1);
        if (li === 0 && line > 0) {
          // reset tasks at the start of a new cycle
          taskItems.forEach(function (t) { t.classList.remove('is-done'); });
        }
        line++;
        timer = setTimeout(loop, 1100);
      });
    }
    // start after hero settles
    timer = setTimeout(loop, 900);
  } else if (transcript && reduced) {
    // static fallback
    var statics = [
      { spk: 'Анна К.', cls: '', text: 'Давайте зафиксируем цели на спринт.' },
      { spk: 'Максим С.', cls: 'spk-g', text: 'Беру макет главной, покажу к пятнице.' },
      { spk: 'Игорь Д.', cls: 'spk-o', text: 'Согласую бюджет с финотделом.' }
    ];
    statics.forEach(function (s) {
      var el = document.createElement('div');
      el.className = 't-line ' + s.cls;
      el.style.opacity = 1; el.style.transform = 'none';
      el.innerHTML = '<span class="t-spk"></span><p></p>';
      el.querySelector('.t-spk').textContent = s.spk;
      el.querySelector('p').textContent = s.text;
      transcript.appendChild(el);
    });
    if (tasks) tasks.querySelectorAll('[data-task]').forEach(function (t) { t.classList.add('is-done'); });
  }

  /* ---------- Panel tabs (transcript/tasks visual) ---------- */
  var panelTabs = document.querySelectorAll('.panel__tab');
  panelTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      panelTabs.forEach(function (t) { t.classList.remove('is-active'); });
      tab.classList.add('is-active');
    });
  });
})();
