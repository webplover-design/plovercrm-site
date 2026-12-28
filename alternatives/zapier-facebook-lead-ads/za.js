/* Zapier alternative for Facebook lead ads: the Zap audit tally (which ticked jobs happen inside PloverCRM), the task
   calculator (leads x action steps against Zapier's starting tiers), the two-lane switch on small screens and the
   jump-to-topic select in the guide. Without JavaScript the audit and the calculator show their starting example and the
   lanes stay side by side. Nothing typed or ticked leaves the page. */
(function () {
  var fmt = function (n) { return n.toLocaleString('en-US'); };
  var leads = document.getElementById('za-leads'), steps = document.getElementById('za-steps');
  function calc() {
    if (!leads || !steps) return;
    var l = +leads.value, s = +steps.value, t = l * s;
    document.getElementById('za-leads-out').textContent = fmt(l);
    document.getElementById('za-steps-out').textContent = s;
    document.getElementById('za-tasks').textContent = fmt(t);
    document.querySelectorAll('.za-tiers li').forEach(function (li) {
      var cap = +li.dataset.cap, bar = li.querySelector('.za-bar i'), msg = li.querySelector('.za-fitmsg');
      if (bar) bar.style.width = Math.min(100, t / cap * 100) + '%';
      if (li.classList.contains('za-locked') || !msg) return;
      var over = t > cap;
      li.classList.toggle('over', over);
      msg.textContent = over ? fmt(t - cap) + ' tasks over this tier' : 'Fits, with ' + fmt(cap - t) + ' tasks to spare';
    });
  }
  if (leads && steps) { leads.addEventListener('input', calc); steps.addEventListener('input', calc); calc(); }

  var jobs = document.querySelectorAll('.za-job');
  var inN = document.getElementById('za-in'), allN = document.getElementById('za-all'), msg = document.getElementById('za-tally-msg');
  function audit() {
    var all = 0, inside = 0, out = [], actions = 0;
    jobs.forEach(function (j) {
      var box = j.querySelector('input'); j.classList.toggle('on', box.checked);
      if (!box.checked) return;
      all++;
      if (j.dataset.kind === 'in') inside++; else out.push(j.querySelector('b').textContent.toLowerCase());
      if (j.dataset.task === '1') actions++;
    });
    inN.textContent = inside; allN.textContent = all;
    if (!all) msg.textContent = 'Tick the jobs your Zap does today, starting with catching the lead.';
    else if (!out.length) msg.textContent = 'Every job you ticked happens inside PloverCRM, so this Zap can be turned off once a test lead arrives.';
    else msg.textContent = 'Still needs another app: ' + out.join(' and ') + '. Keep a small Zap for ' + (out.length > 1 ? 'those' : 'it') + ', or use a CSV export when you need a report.';
    if (steps && actions) { steps.value = Math.min(6, actions); calc(); }
  }
  if (jobs.length && inN) { jobs.forEach(function (j) { j.querySelector('input').addEventListener('change', audit); }); audit(); }

  var sw = document.querySelector('.za-switch'), lanes = document.querySelector('.za-lanes');
  if (sw && lanes) {
    sw.classList.add('on'); lanes.classList.add('js');
    var btns = sw.querySelectorAll('button');
    function show(id) {
      btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lane === id)); });
      lanes.querySelectorAll('.za-lane').forEach(function (l) {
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
