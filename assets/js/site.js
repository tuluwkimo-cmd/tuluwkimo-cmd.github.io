(function () {
  'use strict';
  var all = function (s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); };
  var clamp = function (v, lo, hi) { return Math.min(hi, Math.max(lo, v)); };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The story: scrolling moves from scene to scene
  var film = document.querySelector('.film');
  var bar = document.querySelector('.progress');
  var frame = null;
  var drawFilm = null;
  if (film && !calm) {
    var stage = film.querySelector('.stage');
    var scenes = all('.scene', film);
    var dots = all('.dots button', film);
    var count = film.querySelector('.count');
    var n = scenes.length;
    film.classList.add('live');
    film.style.height = (n * 70 + 100) + 'vh';
    var travel = function () { return film.offsetHeight - stage.offsetHeight; };
    var headHeight = function () { return parseFloat(getComputedStyle(stage).top) || 0; };
    drawFilm = function () {
      var position = clamp((headHeight() - film.getBoundingClientRect().top) / travel(), 0, 0.9999) * n;
      var current = Math.floor(position);
      scenes.forEach(function (scene, i) { scene.classList.toggle('on', i === current); });
      dots.forEach(function (dot, i) {
        if (i === current) dot.setAttribute('aria-current', 'step'); else dot.removeAttribute('aria-current');
      });
      count.textContent = (current + 1) + ' / ' + n;
      var picture = scenes[current].querySelector('.zoom');
      if (picture) {
        var start = scenes[current].classList.contains('scene-signal') ? 1.55 : 1.02;
        picture.style.transform = 'scale(' + (start + (position - current) * 0.1).toFixed(3) + ')';
      }
    };
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        var top = window.scrollY + film.getBoundingClientRect().top - headHeight();
        window.scrollTo(0, top + (i + 0.3) / n * travel());
      });
    });
  }
  function onScroll() {
    frame = null;
    var room = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (room > 0 ? clamp(window.scrollY / room, 0, 1) : 0) + ')';
    if (drawFilm) drawFilm();
  }
  function queue() { if (frame === null) frame = window.requestAnimationFrame(onScroll); }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  onScroll();

  // Experience tabs
  all('.tabs').forEach(function (tabs) {
    var buttons = all('[role="tab"]', tabs);
    var panels = all('[role="tabpanel"]', tabs);
    function select(index) {
      buttons.forEach(function (b, i) { b.setAttribute('aria-selected', String(i === index)); b.tabIndex = i === index ? 0 : -1; });
      panels.forEach(function (p, i) { p.hidden = i !== index; });
    }
    buttons.forEach(function (b, i) {
      b.addEventListener('click', function () { select(i); });
      b.addEventListener('keydown', function (e) {
        var step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        var next = (i + step + buttons.length) % buttons.length;
        select(next);
        buttons[next].focus();
      });
    });
    select(0);
  });

  // Project filters
  var filters = all('.filters button');
  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      var wanted = button.getAttribute('data-filter');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
      all('.case').forEach(function (c) { c.hidden = wanted !== 'all' && c.getAttribute('data-group') !== wanted; });
    });
  });

  // Demonstrations on project pages
  all('[data-demo]').forEach(function (demo) {
    var kind = demo.getAttribute('data-demo');
    var field = function (name) { return demo.querySelector('[data-in="' + name + '"]'); };
    var show = function (name, text) { demo.querySelector('[data-out="' + name + '"]').textContent = text; };
    var verdict = demo.querySelector('.verdict');
    if (kind === 'confidence') {
      var judge = function () {
        var c = Number(field('c').value), t = Number(field('t').value);
        show('c', c + '%'); show('t', t + '%');
        verdict.classList.toggle('no', c < t);
        verdict.textContent = c >= t
          ? 'Confident enough: it gives a diagnosis, marked as preliminary guidance.'
          : 'Not confident enough. “Please consult an agronomist.”';
      };
      demo.addEventListener('input', judge); judge();
    }
    if (kind === 'logistic') {
      var line = demo.querySelector('path.line');
      var spread = function () {
        var r = Number(field('r').value), p0 = Number(field('p').value), K = 50, A = (K - p0) / p0, d = '';
        show('r', r.toFixed(1)); show('p', String(p0));
        for (var i = 0; i <= 80; i++) {
          var t = i / 80 * 12, P = K / (1 + A * Math.exp(-r * t));
          d += (i ? 'L' : 'M') + (50 + i / 80 * 535).toFixed(1) + ' ' + (220 - P / K * 180).toFixed(1);
        }
        line.setAttribute('d', d);
        var half = Math.max(0, Math.log(A) / r);
        verdict.textContent = 'Half of the 50 students have the message after about ' + half.toFixed(1) + ' time units.';
      };
      demo.addEventListener('input', spread); spread();
    }
    if (kind === 'app') {
      var load = demo.querySelector('[data-load]');
      load.addEventListener('click', function () {
        var app = document.createElement('iframe');
        app.src = '/warkim-exam-prep/';
        app.title = 'WARKIM EXAM PREP, running here';
        demo.querySelector('.device').replaceChildren(app);
        load.disabled = true;
        load.textContent = 'Opened in the phone';
      });
    }
  });

  // Résumé printing
  var printButton = document.querySelector('[data-print]');
  if (printButton) printButton.addEventListener('click', function () { window.print(); });

  // Contact form: prepares a Telegram message; the visitor sends it themselves
  var form = document.querySelector('form.contact');
  if (!form) return;
  var status = form.querySelector('.status');
  all('button', form).forEach(function (b) { b.disabled = false; });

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
