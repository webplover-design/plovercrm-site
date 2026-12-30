/* Lead attribution page: numbered tooltips on the real screens, the guide's topic select, the three-step test visit and the report question.
   Nothing on the page is sent anywhere. */
(function () {
  /* numbered tooltips on the lead record: hover, keyboard focus or tap; kept inside the screen */
  var wraps = document.querySelectorAll('.lm-pw');
  function place(w) {
    var tip = w.querySelector('.lm-tc');
    w.style.setProperty('--dx', '0px');
    w.classList.remove('below');
    var r = tip.getBoundingClientRect(), vw = document.documentElement.clientWidth, m = 12, dx = 0;
    if (r.left < m) dx = m - r.left; else if (r.right > vw - m) dx = vw - m - r.right;
    var lim = tip.offsetWidth / 2 - 22;
    var arrow = Math.max(-lim, Math.min(lim, dx));
    w.style.setProperty('--dx', dx + 'px');
    tip.style.setProperty('--ax', arrow + 'px');
    if (r.top < 8) w.classList.add('below');
  }
  function closeAll(except) {
    wraps.forEach(function (w) {
      if (w === except) return;
      w.classList.remove('open');
      w.querySelector('.lm-pin').setAttribute('aria-expanded', 'false');
    });
  }
  wraps.forEach(function (w) {
    var btn = w.querySelector('.lm-pin');
    w.addEventListener('mouseenter', function () { closeAll(w); place(w); });
    btn.addEventListener('focus', function () { place(w); });
    btn.addEventListener('click', function () {
      var open = !w.classList.contains('open');
      closeAll(w);
      if (open) place(w);
      w.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (!open) btn.blur();
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.lm-pw')) closeAll(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var a = document.activeElement;
    closeAll();
    if (a && a.closest && a.closest('.lm-pw')) a.blur();
  });
  addEventListener('resize', function () { closeAll(); });

  var select = document.getElementById('topics');
  if (select) {
    select.addEventListener('change', function () {
      var h = document.getElementById(select.value);
      if (!h) return;
      h.focus({ preventScroll: true });
      h.scrollIntoView({ block: 'start', behavior: 'instant' });
      select.selectedIndex = 0;
    });
  }

  /* the test visit: Monday, Friday, form sent. Plays once when it scrolls into view; any tap stops it. */
  var trace = document.querySelector('.la-trace');
  if (trace) {
    var steps = trace.querySelectorAll('.la-days button'), timers = [], io = null;
    var show = function (n) {
      trace.setAttribute('data-step', n);
      steps.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.s === String(n))); });
    };
    steps.forEach(function (b) {
      b.addEventListener('click', function () { timers.forEach(clearTimeout); if (io) io.disconnect(); show(b.dataset.s); });
    });
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        io.disconnect(); show(1);
        timers = [setTimeout(show, 2600, 2), setTimeout(show, 5200, 3)];
      }, { threshold: 0.4 });
      io.observe(trace);
    }
  }

  /* the report question: which field answers it */
  var ask = document.querySelector('.la-ask');
  if (ask) {
    var qs = ask.querySelectorAll('.la-qs button');
    qs.forEach(function (b) {
      b.addEventListener('click', function () {
        ask.setAttribute('data-q', b.dataset.q);
        qs.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      });
    });
  }
})();
