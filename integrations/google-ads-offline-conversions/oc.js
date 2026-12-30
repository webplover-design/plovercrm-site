/* Google Ads offline conversions page: numbered tooltips, the guide's topic select, and three switches
   (the report, the stage stairs, the ticket desk). Nothing on the page is sent anywhere. */
(function () {
  var wraps = document.querySelectorAll('.lm-pw');
  function place(w) {
    var tip = w.querySelector('.lm-tc');
    w.style.setProperty('--dx', '0px');
    w.classList.remove('below');
    var r = tip.getBoundingClientRect(), vw = document.documentElement.clientWidth, m = 12, dx = 0;
    if (r.left < m) dx = m - r.left; else if (r.right > vw - m) dx = vw - m - r.right;
    var lim = tip.offsetWidth / 2 - 22;
    w.style.setProperty('--dx', dx + 'px');
    tip.style.setProperty('--ax', Math.max(-lim, Math.min(lim, dx)) + 'px');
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
  if (select) select.addEventListener('change', function () {
    var h = document.getElementById(select.value);
    if (!h) return;
    h.focus({ preventScroll: true });
    h.scrollIntoView({ block: 'start', behavior: 'instant' });
    select.selectedIndex = 0;
  });

  /* a switch: the pressed button's data-v becomes the box's data-on; parts with the same data-for show */
  function wire(box) {
    var btns = box.querySelectorAll('button[data-v]'), parts = box.querySelectorAll('[data-for]');
    function show(v) {
      box.setAttribute('data-on', v);
      btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === v)); });
      parts.forEach(function (p) { p.classList.toggle('is', p.dataset.for === v); });
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { box.dataset.touched = '1'; show(b.dataset.v); }); });
    show(box.getAttribute('data-on'));
    return show;
  }
  var report = document.querySelector('.oc-report'), showReport = report && wire(report);
  document.querySelectorAll('.oc-stairs,.oc-desk').forEach(wire);

  /* the report opens on "Forms only" and adds the bookings once, unless the visitor has already chosen */
  if (report && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      if (report.dataset.touched) return;
      showReport('forms');
      setTimeout(function () { if (!report.dataset.touched) showReport('booked'); }, 2200);
    }, { threshold: 0.5 });
    io.observe(report);
  }
})();
