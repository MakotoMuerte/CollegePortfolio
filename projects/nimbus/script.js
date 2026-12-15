/* ============================================================
   NIMBUS — landing interactions (vanilla JS)
   ============================================================ */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Sticky nav shadow on scroll ---------- */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (window.scrollY > 8) nav.classList.add("is-scrolled");
    else nav.classList.remove("is-scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 2. Burger / drawer ---------- */
  var burger = document.getElementById("burger");
  var drawer = document.getElementById("drawer");
  var scrim = document.getElementById("scrim");

  function setDrawer(open) {
    burger.classList.toggle("is-open", open);
    drawer.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    if (open) {
      scrim.hidden = false;
      requestAnimationFrame(function () { scrim.classList.add("is-open"); });
      document.body.style.overflow = "hidden";
    } else {
      scrim.classList.remove("is-open");
      document.body.style.overflow = "";
      setTimeout(function () { scrim.hidden = true; }, 280);
    }
  }
  burger.addEventListener("click", function () {
    setDrawer(!drawer.classList.contains("is-open"));
  });
  scrim.addEventListener("click", function () { setDrawer(false); });
  drawer.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setDrawer(false); });
  });
  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) setDrawer(false);
  });

  /* ---------- 3. Scroll reveal ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var delay = parseInt(entry.target.getAttribute("data-delay") || "0", 10);
          setTimeout(function () { entry.target.classList.add("is-visible"); }, delay);
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { revObs.observe(el); });
  }

  /* ---------- 4. Capabilities tabs ---------- */
  var tabs = document.querySelectorAll(".cap__tab");
  var panels = document.querySelectorAll(".cap__panel");
  function activateTab(idx) {
    tabs.forEach(function (t, i) {
      var on = i === idx;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    panels.forEach(function (p, i) {
      if (i === idx) {
        p.hidden = false;
        // force reflow so the animation restarts
        void p.offsetWidth;
        p.classList.add("is-active");
      } else {
        p.hidden = true;
        p.classList.remove("is-active");
      }
    });
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { activateTab(i); });
  });

  /* ---------- 5. Hero terminal typing ---------- */
  var typewriter = document.getElementById("typewriter");
  var caret = document.getElementById("caret");
  if (typewriter) {
    var phrase = "Готово. Предлагаю такую команду:";
    if (prefersReduced) {
      typewriter.textContent = phrase;
      if (caret) caret.style.display = "none";
    } else {
      var i = 0, forward = true;
      function tick() {
        if (forward) {
          typewriter.textContent = phrase.slice(0, i);
          i++;
          if (i > phrase.length) {
            forward = false;
            setTimeout(tick, 2600);
            return;
          }
          setTimeout(tick, 55 + Math.random() * 45);
        } else {
          typewriter.textContent = phrase.slice(0, i);
          i--;
          if (i < 0) {
            i = 0;
            forward = true;
            setTimeout(tick, 700);
            return;
          }
          setTimeout(tick, 28);
        }
      }
      setTimeout(tick, 800);
    }
  }

  /* ---------- 6. "Вставить" copy button ---------- */
  var copyBtn = document.querySelector("[data-copy]");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var code = copyBtn.parentElement.querySelector("code");
      var text = code ? code.textContent : "";
      var done = function () {
        var orig = copyBtn.textContent;
        copyBtn.textContent = "Скопировано";
        copyBtn.classList.add("is-copied");
        setTimeout(function () {
          copyBtn.textContent = orig;
          copyBtn.classList.remove("is-copied");
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(done);
      } else {
        done();
      }
    });
  }

  /* ---------- 7. Stats count-up ---------- */
  var counters = document.querySelectorAll(".count");
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function formatNum(val, decimals) {
    if (decimals > 0) {
      return val.toFixed(decimals).replace(".", ",");
    }
    // thousands separator with thin space
    return Math.round(val).toLocaleString("ru-RU").replace(/,/g, " ");
  }
  function runCounter(el) {
    var to = parseFloat(el.getAttribute("data-to"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var suffix = el.getAttribute("data-suffix") || "";
    if (prefersReduced) {
      el.textContent = formatNum(to, decimals) + suffix;
      return;
    }
    var dur = 1500;
    var start = null;
    function frame(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var val = to * easeOutCubic(p);
      el.textContent = formatNum(val, decimals) + suffix;
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = formatNum(to, decimals) + suffix;
    }
    requestAnimationFrame(frame);
  }
  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(runCounter);
    } else {
      var statObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            statObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (c) { statObs.observe(c); });
    }
  }

  /* ---------- 8. FAQ accordion ---------- */
  var faqItems = document.querySelectorAll(".faq__item");
  faqItems.forEach(function (item) {
    var btn = item.querySelector(".faq__q");
    var ans = item.querySelector(".faq__a");
    btn.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");
      // close others
      faqItems.forEach(function (other) {
        if (other !== item) {
          other.classList.remove("is-open");
          other.querySelector(".faq__q").setAttribute("aria-expanded", "false");
          other.querySelector(".faq__a").style.maxHeight = null;
        }
      });
      if (isOpen) {
        item.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        ans.style.maxHeight = null;
      } else {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
        ans.style.maxHeight = ans.scrollHeight + "px";
      }
    });
  });
  // keep open item sized correctly on resize
  window.addEventListener("resize", function () {
    var open = document.querySelector(".faq__item.is-open .faq__a");
    if (open) open.style.maxHeight = open.scrollHeight + "px";
  });

  /* ---------- 9. Benefit pointer-follow glow ---------- */
  if (!prefersReduced && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll("[data-glow]").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }
})();

/* ============================================================
   ФОНОВАЯ АНИМАЦИЯ «Neon Deck» — сетка светящихся стеклянных плиток
   на ВЕСЬ экран (единый фон под всеми секциями). Сам вид неподвижен;
   реагирует только анимация — свет и волны идут от курсора.
   ============================================================ */
(function () {
  "use strict";
  var cv = document.getElementById("bg-fx");
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext("2d");
  if (!ctx) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer: fine)").matches;
  var DPR = Math.min(window.devicePixelRatio || 1, 1.7);

  /* Neon Deck — перспективный «пол» из стеклянных плиток (как в варианте 11),
     на всю ШИРИНУ экрана (широкий разброс => без пустого края). Сам вид
     неподвижен; реагирует только анимация — свет и волны идут от курсора. */
  var COLS = 34, ROWS = 34, spread = 17, depth = 17, near = 0.7,
      focal = 1.2, camH = 2.45, horizon = 0.5, pw = 3, col = [150, 100, 255];

  var W = 0, H = 0;
  var mx = 0, my = 0, tmx = 0, tmy = 0;      // сглаженные / целевые координаты мыши (-0.5..0.5)
  var cxp = -9999, cyp = -9999;               // экранная позиция курсора для «прожектора»
  var hasCursor = false;

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  }
  window.addEventListener("resize", resize, { passive: true });
  resize();

  if (fine) {
    window.addEventListener("pointermove", function (e) {
      tmx = e.clientX / W - 0.5; tmy = e.clientY / H - 0.5;
      cxp = e.clientX; cyp = e.clientY; hasCursor = true;
    }, { passive: true });
    window.addEventListener("pointerleave", function () { hasCursor = false; });
  }

  function hash(i, j) { return (Math.sin(i * 127.1 + j * 311.7) * 43758.5453) % 1; }

  var start = performance.now(), running = false;
  function frame(now) {
    running = true;
    var t = (now - start) / 1000;

    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#05060e";
    ctx.fillRect(0, 0, W, H);

    var hy = H * horizon;                          // линия горизонта; сам вид неподвижен
    var S = W * 0.55;

    ctx.globalCompositeOperation = "lighter";
    // мягкое свечение у линии горизонта
    var hg = ctx.createLinearGradient(0, hy - H * 0.14, 0, hy + H * 0.28);
    hg.addColorStop(0, "rgba(" + col[0] + "," + col[1] + "," + col[2] + ",0)");
    hg.addColorStop(1, "rgba(" + col[0] + "," + col[1] + "," + col[2] + ",0.08)");
    ctx.fillStyle = hg; ctx.fillRect(0, 0, W, H);

    var gx = spread / COLS, gz = depth / ROWS;
    function P(x, z) { if (z < 0.06) return null; var f = focal / z; return { x: W / 2 + x * f * S, y: hy + camH * f * S, f: f }; }
    var spotR = Math.max(150, W * 0.13), spot2 = 2 * spotR * spotR;
    for (var j = ROWS - 1; j >= 0; j--) {
      var z = near + j * gz;
      var dfade = 1 - ((z - near) / depth);
      for (var i = 0; i < COLS; i++) {
        var x = (i / (COLS - 1) - 0.5) * spread;
        var c1 = P(x - gx * 0.44, z - gz * 0.44), c2 = P(x + gx * 0.44, z - gz * 0.44),
            c3 = P(x + gx * 0.44, z + gz * 0.44), c4 = P(x - gx * 0.44, z + gz * 0.44);
        if (!c1 || !c2 || !c3 || !c4) continue;
        var ph = hash(i, j) * 6.28;
        var v = 0.5 + 0.5 * Math.sin(i * 0.55 + j * 0.45 - t * 2 + ph);
        var inten = Math.pow(Math.max(0, v), pw) * (0.4 + dfade * 0.9);
        // реакция самой анимации на курсор (мягкая): свечение + лёгкие волны
        if (hasCursor) {
          var mxs = (c1.x + c3.x) * 0.5, mys = (c1.y + c3.y) * 0.5;
          var dx = mxs - cxp, dy = mys - cyp, d2 = dx * dx + dy * dy;
          inten += Math.exp(-d2 / spot2) * 0.6 * dfade;
          var dd = Math.sqrt(d2);
          inten += Math.max(0, Math.sin(dd * 0.026 - t * 5)) * Math.exp(-d2 / (spot2 * 6)) * 0.3 * dfade;
        }
        if (inten > 1.6) inten = 1.6;
        ctx.fillStyle = "rgba(" + col[0] + "," + col[1] + "," + col[2] + "," + (0.05 + inten * 0.5) + ")";
        ctx.beginPath();
        ctx.moveTo(c1.x, c1.y); ctx.lineTo(c2.x, c2.y); ctx.lineTo(c3.x, c3.y); ctx.lineTo(c4.x, c4.y); ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "rgba(190,160,255," + (0.08 + inten * 0.3) + ")";
        ctx.lineWidth = 1; ctx.stroke();
      }
    }
    ctx.globalCompositeOperation = "source-over";

    if (!reduce && !document.hidden) requestAnimationFrame(frame);
    else running = false;
  }
  requestAnimationFrame(frame);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && !reduce && !running) { start = performance.now() - 0; requestAnimationFrame(frame); }
  });
})();
