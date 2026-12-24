/* AMCC — Helpers: escaping, icons, links, dates, admission status. */
'use strict';

/* ---------- helpers ---------- */
const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const href = slug => slug === 'home' ? '#/' : '#/' + slug;
const first = v => Array.isArray(v) ? v[0] : v;
const small = v => Array.isArray(v) ? (v[1] || v[0]) : v;
const isBn = s => /[\u0980-\u09FF]/.test(s || '');
const t = s => isBn(s) ? `<span class="bn">${e(s)}</span>` : e(s);
const person = id => D.people.find(p => p.id === id);
const pname = p => [p.rank, p.name].filter(Boolean).join(' ') + (p.retd ? ' (Retd)' : '');
const initials = n => n.split(' ').filter(w => /^[A-Z]/.test(w)).slice(-2).map(w => w[0]).join('');
const official = p => S.officialSite + (p && p.path ? p.path.replace(/^\//, '') : '');
const fdate = n => `${n.d} ${n.m} ${n.y}`;
const dt = iso => new Date(iso);
const fmtD = iso => dt(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const deptTitle = id => (P[id] && P[id].title) || id;
const ext = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '';

const ICONS = {
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  ext: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
  flask: '<path d="M9 2h6M10 2v7L4 20a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2L14 9V2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
  award: '<circle cx="12" cy="8" r="7"/><path d="M8.2 13.9 7 23l5-3 5 3-1.2-9.1"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  bed: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
  hosp: '<path d="M12 6v4M14 8h-4M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18M2 22h20M10 22v-4h4v4"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.7V17c0 .6-.5 1-1 1.2C7.9 18.8 7 20.2 7 22M14 14.7V17c0 .6.5 1 1 1.2 1.2.6 2 2 2 3.8M18 2H6v7a6 6 0 0 0 12 0z"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  compass: '<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.4-6.4 2.1 2.1-6.4z"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  menu: '<path d="M3 12h18M3 6h18M3 18h18"/>',
  fb: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  yt: '<path d="M22.5 6.4a2.8 2.8 0 0 0-1.9-2C18.9 4 12 4 12 4s-6.9 0-8.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.6 2.8 2.8 0 0 0 1.9 2C5.1 20 12 20 12 20s6.9 0 8.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.6z"/><path d="m10 15 5-3-5-3z"/>'
};
const ALIAS = { books: 'book', journal: 'file', pdf: 'file', pc: 'monitor', lab: 'monitor', dorm: 'bed', hospital: 'hosp', sport: 'trophy', scale: 'shield', microscope: 'flask', pill: 'flask', bone: 'flask', stethoscope: 'hosp', bolt: 'award', sprout: 'heart', star: 'award', flag: 'shield', hill: 'globe', anchor: 'globe', visit: 'pin', facebook: 'fb', youtube: 'yt', megaphone: 'bell', pencil: 'file', acad: 'building', plane: 'globe', train: 'arrow', bus: 'arrow', car: 'arrow' };
const ic = n => `<svg class="ico i-${n}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS[ALIAS[n]] || ICONS.check}</svg>`;

const avatar = p => first(p.photo) ? `<img src="${e(small(p.photo))}" alt="${e(pname(p))}" loading="lazy">` : `<div class="av" aria-hidden="true">${e(initials(p.name))}</div>`;
const sh = (k, h, lead, more) => `<div class="sh"><div>${k ? `<span class="k">${e(k)}</span>` : ''}<h2>${e(h)}</h2>${lead ? `<p>${e(lead)}</p>` : ''}</div>${more || ''}</div>`;
const moreLink = (to, label) => `<a class="more" href="${to}">${e(label)} ${ic('arrow')}</a>`;

/* ---------- admission status ---------- */
function admState() {
  const a = S.admission, now = new Date();
  if (now < dt(a.opens)) return { k: 'soon', label: 'Opens ' + fmtD(a.opens) };
  if (now <= dt(a.closes)) return { k: 'open', label: 'Applications open' };
  return { k: 'closed', label: 'Applications closed' };
}
