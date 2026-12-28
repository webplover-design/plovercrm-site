/* Forms and spreadsheets vs CRM: shift switch in the five-row test, the outgrown checker, and the two-lane switch on small screens.
   Without JavaScript the sheet shows the 3 PM notes, every result shows and both lanes stay visible. */
(function () {
  var sheet = document.querySelector('.fs-sheet'), shift = document.querySelectorAll('.fs-shift button');
  if (sheet && shift.length) {
    function set(s) {
      sheet.dataset.shift = s;
      shift.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.shift === s)); });
    }
    set('am');
    shift.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.shift); }); });
  }
  var boxes = document.querySelectorAll('.fs-sign input'), results = document.querySelectorAll('.fs-result');
  var count = document.getElementById('fs-count'), fill = document.getElementById('fs-meter-fill');
  if (boxes.length && results.length) {
    document.querySelector('.fs-score').classList.add('js');
    function score() {
      var n = 0; boxes.forEach(function (b) { if (b.checked) n++; });
      count.textContent = n; fill.style.width = (n / boxes.length * 100) + '%';
      var pick = results[0];
      results.forEach(function (r) { if (n >= +r.dataset.min) pick = r; });
      results.forEach(function (r) { r.hidden = r !== pick; });
      fill.className = n >= 4 ? 'hi' : n >= 2 ? 'mid' : '';
    }
    boxes.forEach(function (b) { b.addEventListener('change', score); });
    score();
  }
  var sw = document.querySelector('.fs-switch'), lanes = document.querySelector('.fs-lanes');
  if (sw && lanes) {
    sw.classList.add('on'); lanes.classList.add('js');
    var btns = sw.querySelectorAll('button');
    function show(id) {
      btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lane === id)); });
      lanes.querySelectorAll('.fs-lane').forEach(function (l) {
        if (l.id === 'lane-' + id) l.removeAttribute('data-hide'); else l.setAttribute('data-hide', '');
      });
    }
    show('sh');
    btns.forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.lane); }); });
  }
})();
