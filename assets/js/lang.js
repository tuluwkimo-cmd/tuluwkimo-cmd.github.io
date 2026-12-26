// Language button: English by default. A chosen language stays while moving
// between pages; refreshing any page returns to English.
(function () {
  var CODES = { en: 'En', om: 'Om', am: 'አማ' };
  var version = (document.currentScript && document.currentScript.src.split('?v=')[1]) || '';
  var button = document.querySelector('.lang-btn');
  var menu = document.querySelector('.lang-menu');
  if (!button || !menu) return;

  var store = {
    get: function () { try { return sessionStorage.getItem('lang'); } catch (e) { return null; } },
    set: function (v) { try { sessionStorage.setItem('lang', v); } catch (e) { /* not kept */ } }
  };
  var dictionaries = {};

  function textNodes() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var parent = node.parentNode;
        return parent.closest('script, style, .lang') || !node.nodeValue.trim()
          ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var list = [];
    while (walker.nextNode()) list.push(walker.currentNode);
    return list;
  }

  function write(lang, words) {
    textNodes().forEach(function (node) {
      if (node.english === undefined) node.english = node.nodeValue;
      var key = node.english.replace(/\s+/g, ' ').trim();
      var found = words && words[key];
      node.nodeValue = found
        ? node.english.match(/^\s*/)[0] + found + node.english.match(/\s*$/)[0]
        : node.english;
    });
    document.documentElement.lang = lang;
    button.querySelector('.lang-code').textContent = CODES[lang];
    menu.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
  }

  function show(lang) {
    if (!CODES[lang]) lang = 'en';
    if (lang === 'en') return write('en', null);
    if (dictionaries[lang]) return write(lang, dictionaries[lang]);
    // Downloaded only when someone asks for that language.
    fetch('/assets/i18n/' + lang + '.json?v=' + version)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (words) { dictionaries[lang] = words; if (store.get() === lang) write(lang, words); })
      .catch(function () { write('en', null); });
  }

  function open(state) {
    menu.hidden = !state;
    button.setAttribute('aria-expanded', String(state));
    // Open towards the side of the screen that has room.
    menu.style.left = 'auto';
    menu.style.right = '0';
    if (state && menu.getBoundingClientRect().left < 8) { menu.style.left = '0'; menu.style.right = 'auto'; }
  }

  document.addEventListener('click', function (e) {
    var choice = e.target.closest('[data-lang]');
    if (choice) {
      store.set(choice.dataset.lang);
      show(choice.dataset.lang);
      open(false);
      button.focus();
    } else if (e.target.closest('.lang-btn')) {
      open(menu.hidden);
    } else {
      open(false);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) { open(false); button.focus(); }
  });

  var entry = window.performance && performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (entry && entry.type === 'reload') store.set('en');
  show(store.get() || 'en');
  // Back and forward can restore an older copy of the page.
  window.addEventListener('pageshow', function (e) { if (e.persisted) show(store.get() || 'en'); });
})();
