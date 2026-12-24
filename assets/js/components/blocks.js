/* AMCC — Reusable blocks: cards, stats, galleries, tables. */
'use strict';

/* ---------- reusable blocks ---------- */
const noticeTable = (items, showImg) => items.length ? `<ul class="nlist">${items.map(n => `<li><a href="${e(n.u)}" target="_blank" rel="noopener">
    <span class="nd"><b>${e(n.d)}</b><span>${e(n.m)} ${e(n.y)}</span></span>
    <span class="nb"><span class="tag ${n.k === 'Notice' ? 'notice' : 'news'}">${e(n.k)}</span><span class="nt">${t(n.t)}</span>${n.x && showImg ? `<span class="nx">${t(n.x)}</span>` : ''}</span>
    <span class="na" aria-hidden="true">${ic('arrow')}</span></a></li>`).join('')}</ul>`
  : '<div class="empty">No notices published yet.</div>';

const newsCard = n => `<a class="ncard" href="${e(n.u)}" target="_blank" rel="noopener">
  ${first(n.img) ? `<img src="${e(first(n.img))}" alt="" loading="lazy">` : ''}
  <div class="b"><span class="meta">${e(fdate(n))} · ${e(n.k)}</span><h3>${t(n.t)}</h3>${n.x ? `<p>${t(n.x)}</p>` : ''}</div></a>`;

const leaderCard = p => `<article class="lead-c">
  <div class="ph">${avatar({ ...p, photo: first(p.photo) })}</div>
  <div class="b"><span class="post">${e(p.post)}</span><h3>${e(pname(p))}</h3>
    ${p.quals ? `<div class="meta">${e(p.quals)}</div>` : ''}
    ${p.quote ? `<p class="q">${e(p.quote.length > 170 ? p.quote.slice(0, 168).replace(/\s\S*$/, '') + '…' : p.quote)}</p>` : '<div style="flex:1"></div>'}
    ${p.message ? moreLink(href(p.message), 'Read message') : moreLink('#/staff/' + p.id, 'View profile')}</div></article>`;

const personRow = p => `<a class="person" href="#/staff/${e(p.id)}"><div class="pa">${avatar(p)}</div>
  <div><b>${e(pname(p))}</b><span>${e(p.post || '')}</span>${p.dept ? `<span>${e(deptTitle(p.dept))}</span>` : ''}</div></a>`;

const statsBlock = dark => `<div class="stats${dark ? ' dark' : ''}">${D.stats.map((s, k) => `<div><i class="sic">${ic(['cal', 'cap', 'hospital', 'building'][k] || 'award')}</i><b>${e(s.n)}${s.n === 500 ? '' : ''}</b><span>${e(s.l)}</span><small>${e(s.s)}</small></div>`).join('')}</div>`;

const boxes = (items, cls) => `<div class="grid ${cls || 'g3'}">${items.map(x => `<div class="box">${x[3] ? `<img class="blogo" src="${e(x[3])}" alt="">` : ic(x[0])}<h3>${e(x[1])}</h3><p class="muted">${e(x[2])}</p></div>`).join('')}</div>`;

const phases = items => `<ol class="stepper">${items.map((x, i) => `<li><div class="sh"><span class="dot">${ic(['book', 'shield', 'flask', 'hospital', 'award'][i] || 'check')}</span><span class="sn">0${i + 1}</span></div><span class="n">${e(x[0])}</span><b>${e(x[2])}</b><span class="d">${e(x[3].replace(/^\w/, c => c.toUpperCase()))}</span></li>`).join('')}</ol>`;

const DEPT_ICON = {
  anatomy: 'M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z',
  physiology: 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7ZM3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27',
  biochemistry: 'M10 2v7.31M14 9.3V2M8.5 2h7M14 9.3a6.5 6.5 0 1 1-4 0M5.52 16h12.96',
  pharmacology: 'm10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7ZM8.5 8.5l7 7',
  'forensic-medicine': 'm16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1ZM2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1ZM7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2',
  pathology: 'M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2ZM12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3',
  microbiology: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8',
  'community-medicine': 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  medicine: 'M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4M20 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z',
  surgery: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12',
  obgyn: 'M9 12h.01M15 12h.01M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1'
};
const DEPT_TONE = { pre: ['#163a5f', '#0e2a47', '#9fc0e6'], para: ['#7a5418', '#4f360e', '#f0d29c'], cli: ['#8a1c2b', '#5c111c', '#f3b4bd'] };
const deptArt = d => {
  if (d.img) return `<img src="${e(d.img)}" alt="" loading="lazy">`;
  const [c1, c2, c3] = DEPT_TONE[d.cat] || DEPT_TONE.pre, ic = DEPT_ICON[d.id] || DEPT_ICON.biochemistry, g = 'dg-' + d.cat;
  return `<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
    <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
    <pattern id="${g}p" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#fff" fill-opacity=".09"/></pattern></defs>
    <rect width="400" height="225" fill="url(#${g})"/><rect width="400" height="225" fill="url(#${g}p)"/>
    <circle cx="330" cy="40" r="120" fill="#fff" fill-opacity=".05"/><circle cx="60" cy="230" r="90" fill="#fff" fill-opacity=".04"/>
    <g transform="translate(244 24) scale(8)" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="${ic}"/></g>
    <g transform="translate(152 64.5) scale(4)" fill="none" stroke="${c3}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="${ic}"/></g></svg>`;
};
const DIC = {
  'anatomy': '<path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"/>',
  'physiology': '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.2 12h4.3l1.5-3 2 6 1.5-3h4.3"/>',
  'biochemistry': '<path d="M10 2v7.31"/><path d="M14 9.3V2"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/>',
  'pharmacology': '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
  'forensic-medicine': '<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
  'pathology': '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
  'microbiology': '<circle cx="12" cy="12" r="5"/><path d="M12 7V3m0 18v-4M7 12H3m18 0h-4M8.5 8.5 5.6 5.6m12.8 12.8-2.9-2.9m0-7 2.9-2.9M5.6 18.4l2.9-2.9"/><circle cx="12" cy="12" r="1"/>',
  'community-medicine': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  'medicine': '<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
  'surgery': '<path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 19-3 3"/><path d="m14 4 6 6"/>',
  'obgyn': '<path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/>'
};
const dic = d => `<span class="dico"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${DIC[d.id] || ICONS.check}</svg></span>`;
const deptList = list => `<div class="dept-g">${list.map(d => `<a href="${href(d.id)}"><span class="dimg">${deptArt(d)}</span>${dic(d)}<span class="db"><span class="ph ph-${e(d.cat)}">${e(d.phase)}</span><b>${e(deptTitle(d.id))}</b><small>${e(d.blurb)}</small><span class="go">View department ${ic('arrow')}</span></span></a>`).join('')}</div>`;

const videoGrid = vs => `<div class="grid g3 vgrid">${vs.map(v => `<div><button class="vid" data-yt="${e(v.id)}" aria-label="Play video: ${e(v.t)}">
  <img src="https://i.ytimg.com/vi/${e(v.id)}/hqdefault.jpg" alt="" loading="lazy"><span class="pl"><i></i></span></button>
  <div class="vt">${e(v.t)}</div><div class="meta">${e(v.d)}</div></div>`).join('')}</div>`;

const gallery = items => `<div class="gal">${items.map(g => `<figure><img src="${e(first(g.img))}" alt="${e(g.t)}" loading="lazy"><figcaption>${e(g.t)}</figcaption></figure>`).join('')}</div>`;

const quoteBlock = q => q ? `<blockquote class="quote"><p>“${e(q.t)}”</p><cite>— ${e(q.a)}${q.r ? ', ' + e(q.r) : ''}</cite></blockquote>` : '';

const keyDates = () => {
  const a = S.admission, st = admState();
  return `<div class="kd">
    <div><small>Applications open</small><b>${e(fmtD(a.opens))}</b><span>12:00 PM</span></div>
    <div><small>Last date to apply</small><b>${e(fmtD(a.closes))}</b><span>11:59 PM</span></div>
    <div><small>Admission test</small><b>${e(fmtD(a.test))}</b><span>10:00 AM</span></div>
  </div>
  <p style="margin-top:18px;display:flex;gap:16px;align-items:center;flex-wrap:wrap"><span class="status${st.k === 'closed' ? ' closed' : ''}">${e(st.label)}</span>
    <span class="muted small">Session ${e(a.session)} · Application fee ${e(a.fee)}</span>
    <a class="btn btn-p" href="${e(a.apply)}" target="_blank" rel="noopener">Apply online ${ic('ext')}</a></p>`;
};

const articles = () => D.journals.filter(j => j.kind !== 'issue');
const issue = () => D.journals.find(j => j.kind === 'issue');
