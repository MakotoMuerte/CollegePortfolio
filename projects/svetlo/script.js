/* СВЕТЛО — светлый сервис-лендинг */
(function () {
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nav = document.getElementById("nav");
  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();

  /* nav scrolled */
  var t = false;
  addEventListener("scroll", function () {
    if (!t) { t = true; requestAnimationFrame(function () { nav.classList.toggle("is-scrolled", scrollY > 6); t = false; }); }
  }, { passive: true });

  /* burger */
  var burger = document.getElementById("burger");
  if (burger) burger.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.querySelectorAll(".nav__drawer a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("is-open"); });
  });

  /* tabs (demo) */
  document.querySelectorAll(".hero__tabs .tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      document.querySelectorAll(".hero__tabs .tab").forEach(function (x) { x.classList.remove("is-active"); });
      tab.classList.add("is-active");
    });
  });

  /* reveal + count trigger */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        en.target.querySelectorAll("[data-count]").forEach(runCount);
        io.unobserve(en.target);
      });
    }, { threshold: .18, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); el.querySelectorAll("[data-count]").forEach(function (c) { c.textContent = c.dataset.count; }); });
  }

  function runCount(el) {
    if (el.dataset.done) return; el.dataset.done = "1";
    var target = parseFloat(el.dataset.count || "0"), start = null, dur = 1400;
    function frame(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * e));
      if (p < 1) requestAnimationFrame(frame); else el.textContent = String(target);
    }
    requestAnimationFrame(frame);
  }

  /* lazy-play band video on view */
  var band = document.querySelector(".band__video");
  if (band && "IntersectionObserver" in window && !reduce) {
    var bio = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) { if (!band.src && band.querySelector("source")) {} band.play().catch(function(){}); }
        else band.pause();
      });
    }, { threshold: .25 });
    bio.observe(band);
  }

  /* form */
  var form = document.getElementById("lead");
  if (form) {
    var st = document.getElementById("status");
    function show(msg, ok) { st.hidden = false; st.textContent = msg; st.className = "field__status " + (ok ? "ok" : "err"); }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim(), contact = form.contact.value.trim();
      if (!name || !contact) { show("Заполните имя и контакт, пожалуйста.", false); return; }
      var digits = (contact.match(/\d/g) || []).length;
      if (digits < 7 && contact.indexOf("@") === -1) { show("Проверьте контакт: телефон, e-mail или @telegram.", false); return; }
      show("Спасибо! Заявка принята — подберём психолога и напишем в течение дня.", true);
      form.reset();
    });
  }
})();
