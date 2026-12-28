/* Mobile lead management page: the field moment stepper, the three-step phone tour, the signal test and lunch test ticks,
   and the jump-to-topic select in the guide. Without JavaScript every moment and every tour step stays visible.
   Nothing ticked leaves the page. */
(function () {
  function press(btns, attr, val) {
    btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset[attr] === val)); });
  }
  function group(btnSel, boxSel, panelSel, attr) {
    var btns = document.querySelectorAll(btnSel), box = document.querySelector(boxSel);
    if (!btns.length || !box) return;
    box.classList.add('js');
    function show(v) {
      press(btns, attr, v);
      box.querySelectorAll(panelSel).forEach(function (p) {
        if (p.dataset[attr] === v) p.removeAttribute('data-off'); else p.setAttribute('data-off', '');
      });
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { show(b.dataset[attr]); }); });
    show(btns[0].dataset[attr]);
  }
  group('.ml-steps-bar button', '.ml-mpbox', '.ml-mp', 'step');
  group('.ml-tour-tabs button', '.ml-tpbox', '.ml-tp', 'tour');

  function ticks(listSel, outId, msgs) {
    var boxes = document.querySelectorAll(listSel + ' input'), out = document.getElementById(outId);
    if (!boxes.length || !out) return;
    function tally() {
      var n = 0;
      boxes.forEach(function (b) { if (b.checked) n++; });
      out.textContent = n === 0 ? msgs[0] : n < boxes.length ? n + ' of ' + boxes.length + msgs[1] : msgs[2];
    }
    boxes.forEach(function (b) { b.addEventListener('change', tally); });
    tally();
  }
  ticks('.ml-sig-test .ml-ticks', 'ml-sig-ready',
        ['0 of 4 done. Start by refreshing while you have signal.', ' done. Keep going with a test lead.',
         'All 4 done. You now know what your phone does without signal.']);
  ticks('.ml-check .ml-ticks', 'ml-lunch-ready',
        ['0 of 3 answered. Start with who needs a call.', ' answered. Note where they got stuck.',
         'All 3 answered without help. Your notes and reminders are doing their job.']);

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
