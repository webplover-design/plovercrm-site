// PloverCRM demo page: walkthrough tabs, enlarge pictures, and the demo launch form (front-end only until wired).
(() => {
"use strict";
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
// enlarge: copy the clicked image into the shared dialog
const modal = $('dialog');
if (modal) for (const b of $$('.visual')) b.onclick = () => {
  const img = b.querySelector('img').cloneNode(true); img.loading = 'eager'; img.removeAttribute('style');
  img.classList.toggle('device', img.height > img.width || +img.getAttribute('height') > +img.getAttribute('width'));
  modal.querySelector('img').replaceWith(img); modal.showModal();
};
// walkthrough: on wide, tall screens the section sticks to the top and the steps change as you scroll;
// elsewhere (and with scripts off) the four steps are stacked one under the other
const walk = $('.dm-walk'), track = $('.dm-track'), tabs = $$('.dm-tabs [role=tab]'), panels = $$('.dm-panel');
if (walk && track && tabs.length) {
  const wide = matchMedia('(min-width: 961px) and (min-height: 640px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const fill = $('.dm-progress-line i'), n = panels.length;
  let on = false, cur = -1, ticking = false;
  const span = () => Math.max(1, track.offsetHeight - innerHeight);
  const top = () => track.getBoundingClientRect().top + scrollY;
  const set = (i, focus) => {
    if (i === cur) { if (focus) tabs[i].focus(); return; }
    cur = i;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    panels.forEach((p, k) => { const a = k === i || !on; p.classList.toggle('is-active', a); p.toggleAttribute('inert', !a); p.setAttribute('aria-hidden', String(!a)); });
    if (focus) tabs[i].focus({preventScroll: true});
  };
  const read = () => {
    ticking = false; if (!on) return;
    const p = Math.min(1, Math.max(0, -track.getBoundingClientRect().top / span()));
    if (fill) fill.style.width = (p * 100).toFixed(1) + '%';
    set(Math.min(n - 1, Math.floor(p * n)));
  };
  const go = (i, focus) => {
    i = Math.max(0, Math.min(n - 1, i));
    if (!on) { panels[i].scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth', block: 'start'}); return; }
    scrollTo({top: top() + span() * (i + 0.5) / n, behavior: calm.matches ? 'auto' : 'smooth'});
    set(i, focus);
  };
  const mode = () => {
    on = wide.matches; walk.classList.toggle('dm-scrolly', on); cur = -1;
    if (on) read(); else { panels.forEach(p => { p.classList.add('is-active'); p.removeAttribute('inert'); p.removeAttribute('aria-hidden'); }); }
  };
  tabs.forEach((t, i) => {
    t.onclick = () => go(i);
    t.onkeydown = e => {
      const k = {ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1}[e.key];
      if (k) { e.preventDefault(); go(cur + k, true); }
      if (e.key === 'Home') { e.preventDefault(); go(0, true); }
      if (e.key === 'End') { e.preventDefault(); go(n - 1, true); }
    };
  });
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(read); } }, {passive: true});
  addEventListener('resize', read);
  wide.addEventListener ? wide.addEventListener('change', mode) : wide.addListener(mode);
  mode();
}
// launch form: checks the two fields; sends nothing until it is connected to the live demo
const form = $('#dm-launch');
if (form) form.onsubmit = e => {
  e.preventDefault();
  const status = $('#dm-status'); let ok = true;
  for (const input of $$('input', form)) {
    const bad = !input.value.trim() || (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()));
    input.setAttribute('aria-invalid', String(bad)); if (bad && ok) { input.focus(); ok = false; }
  }
  status.classList.toggle('err', !ok);
  if (!ok) { status.textContent = 'Please add your name and a valid email address.'; return; }
  if (form.dataset.connected === 'true') { form.submit(); return; }
  status.textContent = 'Preview only: this form is not connected yet, so nothing was sent.';
};
})();
