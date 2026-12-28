/* Multiple websites page: the two-workspace switch, the before-you-call ticks, the view-as access board, the site counter
   and the jump-to-topic select in the guide. Without JavaScript both workspaces stay visible, the access board shows the
   first person and the plan cards are still readable. Nothing typed or ticked leaves the page. */
(function () {
  function press(btns, attr, val) {
    btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset[attr] === val)); });
  }
  // two workspace view
  var tabs = document.querySelectorAll('.mw-tabs button'), box = document.querySelector('.mw-wsbox');
  if (tabs.length && box) {
    box.classList.add('js');
    function site(k) {
      press(tabs, 'site', k);
      box.querySelectorAll('.mw-ws').forEach(function (w) {
        if (w.dataset.site === k) w.removeAttribute('data-off'); else w.setAttribute('data-off', '');
      });
    }
    tabs.forEach(function (b) { b.addEventListener('click', function () { site(b.dataset.site); }); });
    site('a');
  }
  // before you call back
  var ticks = document.querySelectorAll('.mw-ticks input'), ready = document.getElementById('mw-ready');
  if (ticks.length && ready) {
    function tally() {
      var n = 0;
      ticks.forEach(function (t) { if (t.checked) n++; });
      if (n === 0) ready.textContent = '0 of 3 checked. Start with the website address.';
      else if (n < ticks.length) ready.textContent = n + ' of 3 checked. One more look and you are ready.';
      else ready.textContent = 'All 3 checked. You know which business you are calling for.';
    }
    ticks.forEach(function (t) { t.addEventListener('change', tally); });
    tally();
  }
  // view-as access board
  var people = document.querySelectorAll('.mw-people button');
  if (people.length) {
    function who(p) {
      press(people, 'person', p);
      document.querySelectorAll('.mw-acc-state').forEach(function (s) { s.hidden = s.dataset.for !== p; });
    }
    people.forEach(function (b) { b.addEventListener('click', function () { who(b.dataset.person); }); });
  }
  // site counter
  var range = document.getElementById('mw-sites'), out = document.getElementById('mw-sites-out'), msg = document.getElementById('mw-sites-msg');
  var plans = document.querySelectorAll('.mw-plan');
  if (range && plans.length) {
    function count() {
      var n = Number(range.value), pick = null;
      out.textContent = n;
      plans.forEach(function (p) { if (!pick && n <= Number(p.dataset.max)) pick = p; });
      plans.forEach(function (p) { p.classList.toggle('on', p === pick); });
      if (!pick) { msg.textContent = n + ' sites is more than Agency’s 25. The pricing page mentions an Enterprise option for larger setups.'; return; }
      var max = Number(pick.dataset.max), name = pick.querySelector('h3').textContent, room = max - n;
      msg.textContent = name + ' covers ' + n + (n === 1 ? ' site' : ' sites') + (room ? ', with room for ' + room + ' more.' : ', which is its full allowance.');
    }
    range.addEventListener('input', count);
    count();
  }
  // guide select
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
