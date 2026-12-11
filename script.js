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
