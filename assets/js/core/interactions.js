/* AMCC — UI interactions and app start-up. */
'use strict';

/* ---------- interactions ---------- */
function closeNav() { if (nav.contains(document.activeElement)) document.activeElement.blur(); nav.querySelectorAll('li.x').forEach(li => li.classList.remove('x')); nav.classList.remove('open'); document.body.classList.remove('lock'); mt.setAttribute('aria-expanded', 'false'); mt.setAttribute('aria-label', 'Open menu'); }
const setHH = () => document.documentElement.style.setProperty('--nh', document.querySelector('.header').getBoundingClientRect().bottom + 'px');
mt.addEventListener('click', () => { setHH(); const o = nav.classList.toggle('open'); document.body.classList.toggle('lock', o); mt.setAttribute('aria-expanded', o); mt.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); });
addEventListener('resize', () => { if (innerWidth > 960) closeNav(); });
addEventListener('keydown', ev => { if (ev.key === 'Escape') closeNav(); });
nav.addEventListener('click', ev => { if (ev.target.closest('a')) closeNav(); });
nav.addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) b.parentElement.classList.toggle('x'); });

document.addEventListener('click', ev => {
  const v = ev.target.closest('.vid');
  if (v && !v.querySelector('iframe')) v.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;

  const f = ev.target.closest('[data-filter] .chip');
  if (f) { const box = f.closest('section'); box.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === f));
    box.querySelectorAll('[data-g]').forEach(r => r.hidden = f.dataset.f !== 'all' && !r.dataset.g.split(' ').includes(f.dataset.f)); }

  const c = ev.target.closest('[data-lib] .chip');
  if (c) { const box = c.closest('section'); box.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === c)); libFilter(box); }

  const tb = ev.target.closest('[data-tabs] button');
  if (tb) { const box = tb.closest('section'); box.querySelectorAll('[data-tabs] button').forEach(x => x.classList.toggle('on', x === tb));
    box.querySelectorAll('[data-pane]').forEach(p => p.hidden = p.dataset.pane !== tb.dataset.i); }
});
document.addEventListener('input', ev => { if (ev.target.matches('[data-q]')) libFilter(ev.target.closest('section')); });
function libFilter(box) {
  const q = (box.querySelector('[data-q]') || {}).value || '', on = box.querySelector('.chip.on'), cat = on ? on.dataset.c : 'all';
  const rows = box.querySelectorAll('[data-t]'); rows.forEach(r => r.hidden = (cat !== 'all' && r.dataset.t !== cat) || (q && !r.dataset.s.includes(q.toLowerCase()))); const none = box.querySelector('[data-none]'); if (none) none.hidden = [...rows].some(r => !r.hidden);
}
document.addEventListener('submit', ev => {
  if (ev.target.id !== 'cform') return;
  ev.preventDefault();
  const f = new FormData(ev.target);
  location.href = `mailto:${S.email}?subject=${encodeURIComponent('[' + f.get('subject') + '] ' + f.get('name'))}&body=${encodeURIComponent(f.get('msg') + '\n\n' + f.get('name') + '\n' + f.get('email') + '\n' + (f.get('phone') || ''))}`;
});
