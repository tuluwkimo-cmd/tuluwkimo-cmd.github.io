// Runs before the page paints, so a saved theme never flashes.
// The theme switch and small-screen menu live here too, so they work even if site.js fails to load.
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  // Dark is the default. A switch to light stays while moving between pages;
  // refreshing any page returns to dark.
  function applyTheme() {
    var saved = null;
    try { saved = sessionStorage.getItem('theme'); } catch (e) { /* storage blocked: stay dark */ }
    root.setAttribute('data-theme', saved === 'light' ? 'light' : 'dark');
  }
  try {
    var entry = performance.getEntriesByType('navigation')[0];
    if (entry && entry.type === 'reload') sessionStorage.removeItem('theme');
  } catch (e) { /* nothing to reset */ }
  applyTheme();
  window.addEventListener('pageshow', function (e) { if (e.persisted) applyTheme(); });

  function setMenu(open) {
    document.getElementById('nav').classList.toggle('open', open);
    document.querySelector('.menu-btn').setAttribute('aria-expanded', String(open));
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('.menu-btn')) {
      setMenu(!document.getElementById('nav').classList.contains('open'));
    } else if (e.target.closest('.theme-btn')) {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { sessionStorage.setItem('theme', next); } catch (err) { /* not saved */ }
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
