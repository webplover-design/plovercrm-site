/* Service businesses page: numbered tooltips, the guide's topic select, the service-area map, the callback checklist and the week board.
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

  var press = function (list, on) { list.forEach(function (b) { b.setAttribute('aria-pressed', String(b === on)); }); };

  /* service-area map: the buttons or the pins choose a request */
  var area = document.querySelector('.sb-area');
  if (area) {
    var picks = area.querySelectorAll('.sb-pick button');
    var pick = function (k) { area.setAttribute('data-case', k); press(picks, area.querySelector('.sb-pick [data-c="' + k + '"]')); };
    picks.forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.c); }); });
    area.querySelectorAll('.sb-mp').forEach(function (g) { g.addEventListener('click', function () { pick(g.dataset.k); }); });
  }

  /* callback checklist: the first four ticks make a callback you can keep, the fifth is about the visit */
  var form = document.querySelector('.sb-check');
  if (form) {
    var boxes = [].slice.call(form.querySelectorAll('input')), out = form.querySelector('.sb-verdict');
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    var update = function () {
      var n = boxes.slice(0, 4).filter(function (b) { return b.checked; }).length, visit = boxes[4].checked, t;
      form.setAttribute('data-n', n);
      form.setAttribute('data-visit', visit);
      if (n < 4) {
        var hint = !boxes[0].checked || !boxes[1].checked ? 'Start with the job and the address.' : !boxes[2].checked ? 'Give the call to one person.' : 'Agree a time with the customer.';
        t = [visit ? 'You promised a visit too early.' : 'Don\u2019t offer a time yet.', hint];
      } else t = visit ? ['Both promises are clear.', 'Put the visit in your job calendar.'] : ['You can keep this callback.', 'Talk about the visit on the call.'];
      out.innerHTML = '<b></b><span></span>';
      out.firstChild.textContent = t[0];
      out.lastChild.textContent = t[1];
    };
    boxes.forEach(function (b) { b.addEventListener('change', update); });
    update();
  }

  /* week board: plays once when it scrolls into view; any tap stops it */
  var week = document.querySelector('.sb-week');
  if (week) {
    var steps = week.querySelectorAll('.sb-steps button'), timers = [], io = null;
    var show = function (n) { week.setAttribute('data-step', n); press(steps, week.querySelector('[data-s="' + n + '"]')); };
    steps.forEach(function (b) {
      b.addEventListener('click', function () { timers.forEach(clearTimeout); if (io) io.disconnect(); show(b.dataset.s); });
    });
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        timers = [setTimeout(show, 2200, 2), setTimeout(show, 5000, 3)];
      }, { threshold: 0.5 });
      io.observe(week);
    }
  }
})();
