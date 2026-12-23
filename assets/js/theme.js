// Runs before the page paints, so a saved theme never flashes.
// The theme switch and small-screen menu live here too, so they work even if site.js fails to load.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  } catch (e) { /* storage blocked: follow the system setting */ }

  function setMenu(open) {
    document.getElementById('nav').classList.toggle('open', open);
    document.querySelector('.menu-btn').setAttribute('aria-expanded', String(open));
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('.menu-btn')) {
      setMenu(!document.getElementById('nav').classList.contains('open'));
    } else if (e.target.closest('.theme-btn')) {
      var current = root.getAttribute('data-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (err) { /* not saved */ }
    }
  });
  document.addEventListener('keydown', function (e) {
    var nav = document.getElementById('nav');
    if (e.key === 'Escape' && nav && nav.classList.contains('open')) {
      setMenu(false);
      document.querySelector('.menu-btn').focus();
    }
  });
})();
