(function () {
  var root = document.documentElement;
  var toggle = document.querySelector('.theme-toggle');
  var meta = document.getElementById('theme-color');

  function paint(theme) {
    root.setAttribute('data-theme', theme);
    if (meta) meta.setAttribute('content', theme === 'light' ? '#fbf9f5' : '#0a0d11');
    if (toggle) toggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
  }

  paint(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      paint(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  if (window.matchMedia) {
    var media = window.matchMedia('(prefers-color-scheme: light)');
    var follow = function (event) {
      var saved = null;
      try { saved = localStorage.getItem('theme'); } catch (e) {}
      if (!saved) paint(event.matches ? 'light' : 'dark');
    };
    if (media.addEventListener) media.addEventListener('change', follow);
    else if (media.addListener) media.addListener(follow);
  }
})();

/* scroll reveals: only elements that are actually offscreen start hidden */
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

  items.forEach(function (el) { io.observe(el); });

  /* anything already in view on load gets its reveal immediately, staggered by its --d */
  function revealInView() {
    items.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-in');
    });
  }

  window.setTimeout(revealInView, 60);
  /* belt and braces: if the observer never fires, nothing stays hidden */
  window.setTimeout(revealInView, 1200);
  window.addEventListener('load', revealInView);
})();
