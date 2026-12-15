// mark JS enabled so reveal states only apply with JS (no-JS = visible)
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
  // reveal on scroll
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(function (el, i) {
    el.style.transitionDelay = (Math.min(i % 4, 3) * 0.08) + 's';
    io.observe(el);
  });

  // mobile menu
  var burger = document.getElementById('burger');
  var pill = document.querySelector('.nav-pill');
  if (burger) {
    burger.addEventListener('click', function () { pill.classList.toggle('open'); });
    pill.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { pill.classList.remove('open'); });
    });
  }

  // active nav link on scroll
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-pill a'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        var id = '#' + e.target.id;
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === id); });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(function (s) { if (s) spy.observe(s); });
});
