/* WordPress CRM vs SaaS CRM: the hosting-model switch and name tally on the who-runs-what board, the two-lane switch
   on small screens, and the jump-to-topic select in the guide. Without JavaScript the board shows the WordPress
   column, both lanes stay visible and the guide is still a scrollable list. Names typed on the board stay in the page. */
(function () {
  var board = document.querySelector('.ws-board');
  if (board) {
    var rb = board.querySelectorAll('.ws-route button');
    function route(r) {
      board.dataset.route = r;
      rb.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.route === r)); });
    }
    rb.forEach(function (b) { b.addEventListener('click', function () { route(b.dataset.route); }); });
    var inputs = board.querySelectorAll('.ws-job input'), out = document.getElementById('ws-named'), msg = document.getElementById('ws-tally-msg');
    var start = msg ? msg.textContent : '';
    function tally() {
      var n = 0;
      inputs.forEach(function (i) { var on = i.value.trim() !== ''; if (on) n++; i.closest('.ws-job').classList.toggle('named', on); });
      out.textContent = n;
      if (!msg) return;
      if (n === 0) msg.textContent = start;
      else if (n < inputs.length) msg.textContent = (inputs.length - n) + ' still blank. Those are the jobs that get skipped when someone is away.';
      else msg.textContent = 'Every job has a name. Add a backup person for holidays, and you are ready to choose.';
    }
    inputs.forEach(function (i) { i.addEventListener('input', tally); });
    tally();
  }
  var sw = document.querySelector('.ws-switch'), lanes = document.querySelector('.ws-lanes');
  if (sw && lanes) {
    sw.classList.add('on'); lanes.classList.add('js');
    var btns = sw.querySelectorAll('button');
    function show(id) {
      btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lane === id)); });
      lanes.querySelectorAll('.ws-lane').forEach(function (l) {
        if (l.id === 'lane-' + id) l.removeAttribute('data-hide'); else l.setAttribute('data-hide', '');
      });
    }
    show('pv');
    btns.forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.lane); }); });
  }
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
