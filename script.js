(function () {
  'use strict';
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section'));
  var dots = document.getElementById('dots');
  var topbar = document.getElementById('topbar');

  // 1. Sidebar dots (desktop) dengan label saat hover
  sections.forEach(function (s) {
    var a = document.createElement('a');
    a.href = '#' + s.id;
    a.setAttribute('aria-label', s.dataset.label);
    a.innerHTML = '<span>' + s.dataset.label + '</span>';
    dots.appendChild(a);
  });
  var links = dots.querySelectorAll('a');

  // 2. Smooth scroll (CSS scroll-behavior + fallback untuk klik)
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });

  // 3. Scroll reveal + penanda section aktif
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) {
    reduce ? el.classList.add('in') : revealIO.observe(el);
  });

  var activeIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        var i = sections.indexOf(en.target);
        links.forEach(function (l, j) { l.classList.toggle('active', i === j); });
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  sections.forEach(function (s) { activeIO.observe(s); });

  // Top progress bar (mobile)
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      topbar.style.width = (h > 0 ? window.scrollY / h * 100 : 0) + '%';
      ticking = false;
    });
  }, { passive: true });

  // 4. Lightbox gambar
  var box = document.getElementById('lightbox');
  var boxImg = box.querySelector('img');
  function close() { box.hidden = true; }
  document.querySelectorAll('figure img').forEach(function (img) {
    img.addEventListener('click', function () {
      boxImg.src = img.src; boxImg.alt = img.alt; box.hidden = false;
      box.querySelector('button').focus();
    });
  });
  box.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
