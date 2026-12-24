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
  microscope: '<path d="M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2zM12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
  dna: '<path d="M2 15c6.7-6 13.3 0 20-6M2 9c6.7 6 13.3 0 20 6M5 10.5v3M9 8.3v7.4M15 8.3v7.4M19 10.5v3"/>',
  brain: '<path d="M12 5a3 3 0 1 0-5.99.13A4 4 0 0 0 4 12.5a4 4 0 0 0 2 7.5 3 3 0 0 0 6-1V5zM12 5a3 3 0 1 1 5.99.13A4 4 0 0 1 20 12.5a4 4 0 0 1-2 7.5 3 3 0 0 1-6-1"/>',
  pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7zM8.5 8.5l7 7"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0L5 7zM19 7l-3 7a3 3 0 0 0 6 0l-3-7z"/>',
  pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  drop: '<path d="M12 2.7 6.3 8.4a8 8 0 1 0 11.4 0L12 2.7z"/>',
  virus: '<circle cx="12" cy="12" r="5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M4.9 4.9l3.5 3.5M15.6 15.6l3.5 3.5M4.9 19.1l3.5-3.5M15.6 8.4l3.5-3.5"/>',
  bug: '<path d="M8 2l1.9 1.9M16 2l-1.9 1.9M9 7.1V6a3 3 0 0 1 6 0v1.1M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6zM12 20v-9M6 13H2M22 13h-4M3 21l3.5-3M21 21l-3.5-3M3 7l3 2M21 7l-3 2"/>',
  baby: '<path d="M9 12h.01M15 12h.01M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5M19 6.3A9 9 0 0 1 21 12a9 9 0 1 1-9-9c2 0 3.5 1.1 3.5 2.5S14.3 8 13 8"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  steth: '<path d="M5 2v6a5 5 0 0 0 10 0V2M5 2H3M15 2h2M10 13v3a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="12" r="2"/>',
  syringe: '<path d="m18 2 4 4M17 7l3-3M19 9 8.7 19.3a2.4 2.4 0 0 1-3.4 0l-.6-.6a2.4 2.4 0 0 1 0-3.4L15 5M9 11l4 4M5 19l-3 3M14 4l6 6"/>',
  chart: '<path d="M3 3v18h18M8 17v-5M13 17V8M18 17v-9"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10zM2 21c0-3 1.9-5.4 5.2-6"/>',
  apple: '<path d="M12 6.5c-1-1.5-3-2-4.5-1.5C4 6 3.5 10 4.5 13.5 5.5 17 8 21 10 21c1 0 1.3-.5 2-.5s1 .5 2 .5c2 0 4.5-4 5.5-7.5 1-3.5.5-7.5-3-8.5-1.5-.5-3.5 0-4.5 1.5zM12 6.5C12 4 13.5 2.5 15 2"/>',
  bone: '<path d="M17 10c.7-.7 1.7-.7 2.5 0a2.1 2.1 0 0 0 1-3.5 2.1 2.1 0 0 0-3.5-1 1.8 1.8 0 0 1 0-2.5L14 6 6 14l-3 3a1.8 1.8 0 0 1 2.5 0 2.1 2.1 0 0 0 1 3.5 2.1 2.1 0 0 0 3.5-1c-.7-.8-.7-1.8 0-2.5L17 10z"/>',
  cells: '<circle cx="8" cy="8" r="4"/><circle cx="17" cy="15" r="5"/><circle cx="8" cy="8" r="1"/><circle cx="17" cy="15" r="1.5"/>',
  lungs: '<path d="M12 4v8M12 12c-1 1-3 1-4 0M12 12c1 1 3 1 4 0M8 7c-3 1-5 5-5 10 0 2 1 3 3 3s3-1 3-3V9a2 2 0 0 0-1-2zM16 7c3 1 5 5 5 10 0 2-1 3-3 3s-3-1-3-3V9a2 2 0 0 1 1-2z"/>',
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
