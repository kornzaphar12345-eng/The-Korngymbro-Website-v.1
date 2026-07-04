/* THE KORNGYMBRO BLUEPRINT — interactions */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- year ---- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* ---- hero load sequence ---- */
  var hero = document.querySelector('.hero');
  window.addEventListener('load', function () {
    if (hero) hero.classList.add('loaded');
  });
  // fallback if load already fired
  if (document.readyState === 'complete' && hero) hero.classList.add('loaded');

  /* ---- sticky nav ---- */
  var nav = document.getElementById('nav');
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle('is-stuck', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- reveal on scroll ---- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- count up hero ages ---- */
  if (!reduce) {
    document.querySelectorAll('.age[data-count]').forEach(function (el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      var start = null, dur = 1100;
      function step(t) {
        if (start === null) start = t;
        var p = Math.min((t - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
    });
  }

  /* ---- subtle hero parallax ---- */
  var heroBg = document.querySelector('.hero__bg');
  if (heroBg && !reduce) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var yv = Math.min(window.scrollY, window.innerHeight);
        heroBg.style.transform = 'scale(1.08) translateY(' + (yv * 0.12) + 'px)';
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---- before / after sliders ---- */
  document.querySelectorAll('[data-ba]').forEach(function (root) {
    var stage = root.querySelector('.ba-slider__stage');
    var beforeWrap = root.querySelector('.ba-slider__before-wrap');
    var beforeImg = root.querySelector('.ba-slider__before');
    var handle = root.querySelector('.ba-slider__handle');
    if (!stage || !beforeWrap || !handle) return;

    var dragging = false;

    function setPos(clientX) {
      var rect = stage.getBoundingClientRect();
      var pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(0, Math.min(100, pct));
      beforeWrap.style.width = pct + '%';
      handle.style.left = pct + '%';
      // keep the before image aligned to the stage, not the clipped wrapper
      if (beforeImg) beforeImg.style.width = rect.width + 'px';
    }

    function sizeImg() {
      var rect = stage.getBoundingClientRect();
      if (beforeImg) beforeImg.style.width = rect.width + 'px';
    }
    sizeImg();
    window.addEventListener('resize', sizeImg);

    function down(x) { dragging = true; setPos(x); }
    function move(x) { if (dragging) setPos(x); }
    function up() { dragging = false; }

    stage.addEventListener('mousedown', function (e) { e.preventDefault(); down(e.clientX); });
    window.addEventListener('mousemove', function (e) { move(e.clientX); });
    window.addEventListener('mouseup', up);

    stage.addEventListener('touchstart', function (e) { down(e.touches[0].clientX); }, { passive: true });
    stage.addEventListener('touchmove', function (e) { move(e.touches[0].clientX); }, { passive: true });
    stage.addEventListener('touchend', up);

    // hover-to-reveal on desktop pointer move (subtle)
    stage.addEventListener('mousemove', function (e) { if (!dragging) return; setPos(e.clientX); });
  });

  /* ---- smooth-scroll offset for fixed nav ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      var top = t.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
    });
  });
})();
