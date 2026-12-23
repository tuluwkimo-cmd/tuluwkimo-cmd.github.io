(function () {
  'use strict';
  var root = document.documentElement;

  // Gentle entrance of sections as they are reached. Content is only hidden once this code is running.
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); watcher.unobserve(entry.target); }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.8) el.classList.add('in'); else watcher.observe(el);
    });
    root.classList.add('reveals');
  }

  // Résumé printing
  var printButton = document.querySelector('[data-print]');
  if (printButton) printButton.addEventListener('click', function () { window.print(); });

  // Contact form: prepares a Telegram message; the visitor sends it themselves
  var form = document.querySelector('form.contact');
  if (!form) return;
  var status = form.querySelector('.status');
  form.querySelectorAll('button').forEach(function (b) { b.disabled = false; });

  function compose() {
    var data = new FormData(form);
    if (data.get('website')) return null; // honeypot filled: ignore
    var name = String(data.get('name')).trim();
    var message = String(data.get('message')).trim();
    if (!name || !message) {
      status.textContent = 'Please add your name and a message.';
      form.querySelector(name ? '#c-message' : '#c-name').focus();
      return null;
    }
    return 'Hello Tulu,\n\n' + message + '\n\nFrom: ' + name + '\nAbout: ' + data.get('topic');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = compose();
    if (!text) return;
    var url = 'https://t.me/' + form.getAttribute('data-telegram') + '?text=' + encodeURIComponent(text);
    window.open(url, '_blank', 'noopener');
    status.textContent = 'If Telegram did not open, ';
    var link = document.createElement('a');
    link.href = url; link.target = '_blank'; link.rel = 'noopener';
    link.textContent = 'open it here';
    status.appendChild(link);
    status.appendChild(document.createTextNode('.'));
  });

  form.querySelector('[data-copy]').addEventListener('click', function () {
    var text = compose();
    if (!text) return;
    var done = function () { status.textContent = 'Message copied.'; };
    var failed = function () { status.textContent = 'Copying is blocked here. Select the text and copy it instead.'; };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, failed); else failed();
  });
})();
