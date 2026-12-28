/* PloverCRM vs Groundhogg: price-by-sites switcher and the two-lane switch on small screens.
   Without JavaScript every price panel and both lanes stay visible. */
(function () {
  var sites = document.querySelectorAll('.gh-sites button');
  var panels = document.querySelectorAll('.gh-price-panel');
  function pick(n) {
    sites.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.sites === n)); });
    panels.forEach(function (p) { p.hidden = p.dataset.panel !== n; });
  }
  if (sites.length && panels.length) {
    pick(sites[0].dataset.sites);
    sites.forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.sites); }); });
  }
  var sw = document.querySelector('.gh-switch'), lanes = document.querySelector('.gh-lanes');
  if (sw && lanes) {
    sw.classList.add('on'); lanes.classList.add('js');
    var btns = sw.querySelectorAll('button');
    function show(id) {
      btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lane === id)); });
      lanes.querySelectorAll('.gh-lane').forEach(function (l) {
        if (l.id === 'lane-' + id) l.removeAttribute('data-hide'); else l.setAttribute('data-hide', '');
      });
    }
    show('g');
    btns.forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.lane); }); });
  }
})();
