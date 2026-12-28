/* MetForm page: the form finder and service switches, numbered tooltips on the lead screen, and the jump-to-topic select in the guide.
   Nothing on the page is sent anywhere. */
(function () {
  /* two switches: which form on the Elementor page, and what the service field sends. Without JavaScript every panel stays visible. */
  function sw(sel, attr) {
    var box = document.querySelector(sel);
    if (!box) return;
    box.classList.add('js');
    var bs = box.querySelectorAll('.mf-switch button');
    var pick = function (v) {
      box.setAttribute('data-' + attr, v);
      bs.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset[attr] === v)); });
    };
    bs.forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset[attr]); }); });
    box.querySelectorAll('.mf-blk[data-' + attr + ']').forEach(function (k) { k.addEventListener('click', function () { pick(k.dataset[attr]); }); });
    pick(bs[0].dataset[attr]);
  }
  sw('.mf-insp', 'w');
  sw('.mf-svc', 's');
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
})();
