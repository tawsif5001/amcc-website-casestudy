/* AMCC — Modern segment renderers (override the base set). */
'use strict';
const TOPIC_ICONS = [
  [/bacterio/i, 'microscope'], [/parasit|mycolog/i, 'bug'], [/\bviro/i, 'virus'], [/immuno/i, 'shield'], [/infection/i, 'drop'],
  [/antimicrob|drug|pharmac|prescrib/i, 'pill'],
  [/dissection|gross anatomy|orthopaed/i, 'bone'], [/histolog|histopath|microb|bacterio|parasit|mycolog|general patholog|systemic patholog/i, 'microscope'],
  [/embryo|obstetric|maternal|child|labour/i, 'baby'], [/neuro|psychiatr/i, 'brain'], [/genetic|molecular/i, 'dna'],
  [/cell|biomolecule/i, 'cells'], [/cardio|respirat/i, 'lungs'], [/renal|endocrin|enzyme|metabol|chemical patholog|clinical biochem/i, 'flask'],
  [/haemato/i, 'drop'], [/nutrition/i, 'apple'], [/antimicrob|drug|pharmac|prescrib/i, 'pill'], [/toxicolog/i, 'flask'],
  [/ethic/i, 'shield'], [/court/i, 'building'], [/jurisprud|law/i, 'scale'], [/injur|autops/i, 'file'], [/\bviro|immuno|infection/i, 'bug'],
  [/epidemio|biostat/i, 'chart'], [/environment|occupation/i, 'leaf'], [/primary health|family planning/i, 'heart'],
  [/field visit/i, 'compass'], [/internal medicine|bedside/i, 'steth'], [/paediatric/i, 'baby'], [/dermatolog/i, 'shield'],
  [/ophthalm|ent\b/i, 'eye'], [/anaesthes/i, 'syringe'], [/emergency/i, 'pulse'], [/surgery/i, 'hosp'], [/gynaecolog/i, 'heart']
];
const topicIcon = t => (TOPIC_ICONS.find(([r]) => r.test(t)) || [0, 'book'])[1];

/* ---------- modern page sections (override earlier renderers) ---------- */
const LIB_TONE = { textbook: ['#163a5f', '#0e2a47'], journal: ['#8a1c2b', '#5c111c'], article: ['#3d4f7a', '#273556'], atlas: ['#7a5418', '#4f360e'], thesis: ['#1e6a44', '#124430'], video: ['#2f5f6e', '#1d3f4a'] };
const LIB_ICON = { textbook: 'book', journal: 'file', article: 'file', atlas: 'flask', thesis: 'cap', video: 'monitor' };
const bookArt = i => {
  if (i.cover) return `<img src="${e(i.cover)}" alt="" loading="lazy">`;
  const [a, b] = LIB_TONE[i.type] || LIB_TONE.textbook, words = i.title.split(/[\s:]+/).filter(w => w.length > 2).slice(0, 3);
  return `<svg viewBox="0 0 150 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="bk-${i.type}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
    <rect width="150" height="200" fill="url(#bk-${i.type})"/><rect x="0" width="10" height="200" fill="#000" fill-opacity=".18"/><rect x="22" y="26" width="106" height="1.5" fill="#fff" fill-opacity=".35"/><rect x="22" y="160" width="106" height="1.5" fill="#fff" fill-opacity=".35"/>
    ${words.map((w, k) => `<text x="24" y="${62 + k * 20}" fill="#fff" font-family="Inter,Arial" font-weight="700" font-size="15">${e(w.length > 11 ? w.slice(0, 10) + '…' : w)}</text>`).join('')}
    <text x="24" y="182" fill="#fff" fill-opacity=".7" font-family="Inter,Arial" font-size="9" letter-spacing="1">AMCC LIBRARY</text>
    <g transform="translate(104 168) scale(1)" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[LIB_ICON[i.type]] || ICONS.book}</g></svg>`;
};
const bookCard = (i, L) => { const cat = (L.cats.find(c => c.id === i.type) || { n: i.type }).n, tag = i.url ? 'a' : 'div';
  return `<${tag} class="book" data-t="${e(i.type)}" data-s="${e((i.title + ' ' + (i.author || '')).toLowerCase())}"${i.url ? ` href="${e(i.url)}" target="_blank" rel="noopener"` : ''}>
    <span class="bc">${bookArt(i)}</span><span class="bi"><span class="tag">${e(cat)}</span><b>${e(i.title)}</b><span class="ba">${e(i.author || '')}</span>
    <span class="bm">${i.year ? `<span>${ic('cal')} ${e(i.year)}</span>` : ''}${i.shelf ? `<span>${ic('book')} Shelf ${e(i.shelf)}</span>` : ''}</span></span></${tag}>`; };
const imgPool = () => [...D.campus.map(c => [c.img, c.cap]), ...D.gallery.map(g => [first(g.img), g.t]), ...D.news.filter(n => n.k === 'News' && first(n.img)).map(n => [first(n.img), n.t])];
const dept = p => D.departments.find(x => x.id === p.dept);
const absu = u => /^data:/.test(u) ? u : new URL(u, document.baseURI).href;

Object.assign(SEG, {
  elib: g => { const L = D.library, items = g.compact ? L.items.slice(0, 6) : L.items;
    return `<section data-lib><h2>${g.compact ? 'From the catalogue' : 'Catalogue'}</h2>
      ${g.compact ? '' : `<div class="libbar"><label class="sbox">${ic('search')}<input class="search" type="search" placeholder="Search by title or author" aria-label="Search the catalogue" data-q></label>
      <div class="filters">${['all', ...L.cats.map(c => c.id)].map((c, k) => `<button class="chip${k ? '' : ' on'}" data-c="${c}">${e(c === 'all' ? 'All' : L.cats.find(x => x.id === c).n)}</button>`).join('')}</div></div>`}
      <div class="books">${items.map(i => bookCard(i, L)).join('')}</div>
      <div class="empty" data-none hidden>No titles match your search.</div>
      ${g.compact ? `<p style="margin-top:22px"><a class="btn btn-o" href="#/e-library">Browse the full e-library ${ic('arrow')}</a></p>` : ''}</section>`; },
  newsList: () => { const [f, ...rest] = D.news;
    return `<section><a class="nfeat" href="${e(f.u)}" target="_blank" rel="noopener"><span class="nfi">${first(f.img) ? `<img src="${e(first(f.img))}" alt="" loading="lazy">` : ''}</span>
      <span class="nfb"><span class="tag ${f.k === 'Notice' ? 'notice' : 'news'}">${e(f.k)}</span><span class="meta">${e(fdate(f))}</span><b>${t(f.t)}</b>${f.x ? `<span class="nx">${t(f.x)}</span>` : ''}<span class="go">Read more ${ic('arrow')}</span></span></a>
      <div class="grid g2" style="margin-top:22px">${rest.map(newsCard2).join('')}</div></section>`; },
  deptOrbit: (g, p) => { const d = dept(p), x = (D.deptX || {})[d.id] || {}, nf = D.people.filter(q => q.dept === d.id).length;
    return `<section class="dh2"><div class="dh2i">${deptArt(d)}<div class="dh2o">${dic(d)}<span class="ph ph-${e(d.cat)}">${e(d.phase)}</span><p>${e(d.blurb)}</p></div>${d.imgCredit ? `<a class="credit" href="${e(d.imgCredit.url)}" target="_blank" rel="noopener">Photo: ${e(d.imgCredit.by)} · ${e(d.imgCredit.lic)}</a>` : ''}</div>
      <div class="dstrip"><div>${ic('cal')}<span><small>Phase</small><b>${e(d.phase)}</b></span></div><div>${ic('cap')}<span><small>Examination</small><b>${e(x.exam || '—')}</b></span></div><div>${ic('building')}<span><small>Teaching facilities</small><b>${e(d.where)}</b></span></div><div>${ic('users')}<span><small>${d.head ? 'Head of department' : 'Faculty'}</small><b>${e(d.head || (nf ? nf + (nf === 1 ? ' member' : ' members') : 'To be announced'))}</b></span></div></div></section>
      ${x.official ? `<section><h2>About the department</h2><div class="dabout doff">${x.official.p.map(t => `<p class="doff-p">${e(t)}</p>`).join('')}${x.official.li.length ? `<ul class="doff-l">${x.official.li.map(t => `<li>${ic('check')}<span>${e(t)}</span></li>`).join('')}</ul>` : ''}</div>${x.official.facts.length ? `<dl class="doff-f">${x.official.facts.map(f => { const parts = f[1].replace(/\.$/, '').split(/,\s*/); const list = parts.length >= 3 && parts.every(t => t.length <= 40); const k = f[0].toLowerCase(), icn = /instrument|equipment/.test(k) ? 'flask' : /material/.test(k) ? 'monitor' : 'building'; const val = list ? `<ul class="doff-c">${parts.map(t => { const m = t.trim().match(/^(.*?):\s*(\d+)$/); return m ? `<li>${e(m[1])} <span class="n">${e(m[2])}</span></li>` : `<li>${e(t.trim())}</li>`; }).join('')}</ul>` : `<p>${e(f[1])}</p>`; return `<div><dt>${ic(icn)}<span>${e(f[0])}</span></dt><dd>${val}</dd></div>`; }).join('')}</dl>` : ''}</section>` : x.about ? `<section><h2>About the department</h2><div class="dabout"><p class="lead2">${e(x.about)}</p></div></section>` : ''}`; },
  council: g => { const c = D.councils[g.k]; let n = 0;
    const card = (role, x, lead) => `<div class="cn-c${lead ? ' lead' : ''}"><span class="cn-i">${lead ? ic(role === 'Member Secretary' ? 'file' : 'award') : String(++n).padStart(2, '0')}</span><span class="cn-b"><small>${e(role)}</small><b>${e(x[0])}</b>${x[2] ? `<em>${e(x[2])}</em>` : ''}<span>${e(x[1])}</span></span></div>`;
    return `<section><h2>${e(c.title)}</h2>${c.groups.map(([role, list]) => role === 'Members'
      ? `<h3 class="cn-h">Members <span>${list.length}</span></h3><div class="cn-g">${list.map(x => card('Member', x, false)).join('')}</div>`
      : `<div class="cn-g one">${list.map(x => card(role, x, true)).join('')}</div>`).join('')}</section>`;
  },
  keyContacts: (g, p) => `<section>${sh('College Main', 'Key contacts', 'Call the college office directly. Office hours: ' + e(S.hours.label) + '.')}<div class="fac-g kc-g">${D.keyContacts.map(k => { const q = k.id ? person(k.id) : null; const nm = q ? pname(q) : k.name, po = q ? q.post : k.post, ph = q ? first(q.photo) : k.photo, ql = q ? q.quals : '';
      return `<div class="fac-c kc-c"><span class="fac-ph">${ph ? `<img src="${e(ph)}" alt="${e(nm)}" loading="lazy">` : ''}</span><span class="fac-b"><b>${e(nm)}</b><small>${e(po)}</small>${ql ? `<span>${e(ql)}</span>` : ''}<a class="kc-ph" href="tel:+88${e(k.phone)}">${ic('phone')} ${e(k.phone.replace(/^(\d{5})/, '$1-'))}</a></span></div>`; }).join('')}</div></section>`,
  orgChart: (g, p) => `<section>${sh('Structure', 'Organisational chart', 'The structure for Army Medical Colleges run by the Army Welfare Trust (AWT) follows the BM&DC criteria and standards for medical colleges and the practice of recognised colleges, matched to each college’s finances.')}
    <div class="oc"><a class="oc-img" href="${e(D.organogram.img)}" target="_blank" rel="noopener"><img src="${e(D.organogram.img)}" alt="AMCC organogram" loading="lazy"></a>
      <div class="oc-t"><span class="k">Organogram</span><b>${e(D.organogram.cap)}</b>
        <ul class="oc-l"><li>${ic('check')}<span>Staff are recruited in stages, by infrastructure, institutional need, funds and batch size.</span></li><li>${ic('check')}<span>Any permanent or new post needs prior approval from AWT, Education Division.</span></li></ul>
        <a class="btn btn-o" href="${e(D.organogram.img)}" target="_blank" rel="noopener">View full chart ${ic('ext')}</a></div></div></section>`,
  aboutHistory: (g, p) => `<section>${sh('Our history', 'From CMH Chattogram to Khillapara', 'Key milestones since the college opened in 2015.')}<ol class="hx">${D.aboutX.history.map(h => `<li><span class="hx-y"><b>${e(h[0])}</b><small>${e(h[1])}</small></span><span class="hx-b"><b>${e(h[2])}</b><span>${e(h[3])}</span></span></li>`).join('')}</ol></section>`,
  aboutGoals: (g, p) => `<section>${sh('Objectives', 'What the college sets out to do')}<ol class="tgrid hx-o">${D.aboutX.objectives.map((t2, k) => `<li><span class="tn">${String(k + 1).padStart(2, '0')}</span><span>${e(t2)}</span></li>`).join('')}</ol></section>
    <section>${sh('Core values', 'What we stand for')}<div class="fx-f hx-v">${D.aboutX.values.map(v => `<div>${ic(v[0])}<b>${e(v[1])}</b><span>${e(v[2])}</span></div>`).join('')}</div></section>`,
  deptPeople: (g, p) => {
    const l = D.people.filter(x => x.dept === p.dept).sort((a, b) => (a.forder ?? 99) - (b.forder ?? 99));
    return `<section><h2>Faculty</h2>${l.length ? `<p class="muted fac-n">${l.length} ${l.length === 1 ? 'member' : 'members'}</p><div class="fac-g lim">${l.map((x, i) => `<a class="fac-c${i === 0 ? ' head' : ''}" href="#/staff/${e(x.id)}"><span class="fac-ph">${avatar(x)}</span><span class="fac-b"><b>${e(pname(x))}</b><small>${e(x.fpost || x.post || '')}</small>${x.exp ? `<span>${e(x.exp)}</span>` : ''}</span></a>`).join('')}</div>${l.length > 4 ? `<button type="button" class="btn btn-o fac-more${l.length > 9 ? ' m-t' : ''}" onclick="this.previousElementSibling.classList.remove('lim');this.remove()">See more (${l.length} members)</button>` : ''}`
      : '<p class="muted">Faculty details will be published soon.</p>'}</section>`;
  },
  deptFacts: (g, p) => { const d = dept(p), x = (D.deptX || {})[d.id] || {};
    return `<section><h2>What students learn</h2><ol class="tgrid">${d.topics.map(t2 => `<li><span class="tn ti">${ic(topicIcon(t2))}</span><span>${e(t2)}</span></li>`).join('')}</ol></section>
      ${x.methods ? `<section><h2>How it is taught</h2><div class="mgrid">${x.methods.map(m => `<div>${ic(m[0])}<b>${e(m[1])}</b></div>`).join('')}</div></section>` : ''}
      ${x.outcomes ? `<section><h2>By the end, students can</h2><ol class="outc">${x.outcomes.map((o, k) => `<li><span class="on">${String(k + 1).padStart(2, '0')}</span><b>${e(o)}</b></li>`).join('')}</ol></section>` : ''}`; },
  deptContact: (g, p) => { const c = dept(p).contact || {}, ph = c.phone || S.phone, em = c.email || S.email;
    return `<section><h2>Contact</h2><div class="ccard"><div><b>${c.phone || c.email ? 'Department office' : 'College office'}</b><span class="muted small">${e(c.room || S.hours.label)}</span></div>
      <div class="cbtns"><a class="btn btn-n" href="tel:${e(ph.replace(/\s/g, ''))}">${ic('phone')} Call</a><a class="btn btn-o" href="mailto:${e(em)}">${ic('mail')} Email</a></div></div></section>`; },
  deptNav: (g, p) => { const i = D.departments.findIndex(x => x.id === p.dept), a = D.departments[i - 1], b = D.departments[i + 1];
    return `<section class="pn">${a ? `<a href="${href(a.id)}"><small>← Previous</small><b>${e(deptTitle(a.id))}</b></a>` : '<span></span>'}${b ? `<a class="nx" href="${href(b.id)}"><small>Next →</small><b>${e(deptTitle(b.id))}</b></a>` : '<span></span>'}</section>`; },
  facility: (g, p, slug) => { const id = slug || (location.hash.split('/')[1] || ''), x = (D.facilityX || {})[id]; if (!x) return '';
    const ids = Object.keys(D.facilityX), others = ids.filter(k => k !== id);
    return `<section class="dh2"><div class="dh2i"><img src="${e(x.img)}" alt="" loading="lazy"><div class="dh2o"><span class="dico">${ic(x.icon)}</span><span class="ph">${e(x.tag)}</span><p>${e(p.lead)}</p></div></div>
      <div class="dstrip">${x.facts.map(f => `<div>${ic(f[0])}<span><small>${e(f[1])}</small><b>${e(f[2])}</b></span></div>`).join('')}</div></section>
      <section><h2>Overview</h2><div class="dabout">${x.about.map((t2, k) => `<p class="${k ? 'muted' : 'lead2'}">${e(t2)}</p>`).join('')}</div></section>
      <section><h2>What it offers</h2><div class="fx-f">${x.features.map(f => `<div>${ic(f[0])}<b>${e(f[1])}</b><span>${e(f[2])}</span></div>`).join('')}</div></section>
      <section><h2>Photos</h2><div class="fx-g n${x.gallery.length}">${x.gallery.map(([src, cap]) => `<figure><img src="${e(src)}" alt="${e(cap)}" loading="lazy"><figcaption>${e(cap)}</figcaption></figure>`).join('')}</div></section>
      ${x.video ? `<section><h2>Video</h2>${videoGrid(D.videos.filter(v => v.id === x.video)).replace('grid g3', 'fx-v')}</section>` : ''}
      <section><h2>Other facilities</h2><div class="fx-o">${others.map(k => `<a href="${href(k)}">${ic(D.facilityX[k].icon)}<span><b>${e(P[k].title)}</b><small>${e(D.facilityX[k].tag)}</small></span>${ic('arrow')}</a>`).join('')}</div></section>`; },
  intl: (g, p) => { const off = (P['international'].path ? S.officialSite.replace(/\/$/, '') + '/' + P['international'].path : S.officialSite);
    return `<section class="dh2"><div class="dh2i"><img src="${e(absu(D.campus[0].img))}" alt="" loading="lazy"><div class="dh2o"><span class="dico">${ic('globe')}</span><span class="ph">International admission</span><p>Study MBBS in English, on a safe cantonment campus in Chattogram.</p></div></div>
      <div class="dstrip"><div>${ic('cap')}<span><small>Programme</small><b>MBBS · 5 years + internship</b></span></div><div>${ic('book')}<span><small>Medium</small><b>English</b></span></div><div>${ic('award')}<span><small>Degree</small><b>Bangladesh University of Professionals</b></span></div><div>${ic('shield')}<span><small>Recognition</small><b>BM&amp;DC</b></span></div></div></section>
      <section><h2>Why study at AMCC</h2><div class="fx-f">
        <div>${ic('shield')}<b>Safe cantonment campus</b><span>A secure, disciplined environment inside Chattogram Cantonment.</span></div>
        <div>${ic('bed')}<b>Residential life</b><span>Dormitories with modern amenities and comprehensive security.</span></div>
        <div>${ic('hospital')}<b>Clinical training</b><span>Bedside teaching at CMH Chattogram, with a 500-bed hospital under construction.</span></div>
        <div>${ic('pin')}<b>A port-city base</b><span>Bangladesh’s gateway to the sea, between the hills and the Bay of Bengal.</span></div></div></section>
      <section><h2>Eligibility</h2><div class="fx-f">${D.intlAdm.eligibility.map(x => `<div>${ic(x[0])}<b>${e(x[1])}</b><span>${e(x[2])}</span></div>`).join('')}</div></section>
      <section><h2>How to apply</h2><ol class="isteps is5">${D.intlAdm.steps.map(x => `<li><b>${e(x[0])}</b><span>${e(x[1])}</span></li>`).join('')}</ol>
        <p style="margin-top:18px"><a class="btn btn-p" href="${e(D.intlAdm.apply)}" target="_blank" rel="noopener">Apply online ${ic('ext')}</a></p></section>
      <section><h2>Documents required</h2><ul class="ogrid idocs">${D.intlAdm.documents.map(x => `<li>${ic('check')}<span>${e(x)}</span></li>`).join('')}</ul>
        <p class="muted small" style="margin-top:12px">Requirements can change each session. Always confirm with the college before applying.</p></section>
      <section><h2>Prospectus for international students</h2><p class="muted" style="margin-top:-6px">${D.intlAdm.prospectus.length} pages. Select a page to open it full size.</p>
        <div class="pros-g">${D.intlAdm.prospectus.map((src, i) => `<a href="${e(absu(src))}" target="_blank" rel="noopener" aria-label="Prospectus page ${i + 1}"><img src="${e(absu(src))}" alt="Prospectus page ${i + 1}" loading="lazy"><span>${i + 1}</span></a>`).join('')}</div></section>
      <section><div class="icta"><div><b>Questions about studying at AMCC?</b><span>Contact the college office or read the latest details on the official website.</span></div>
        <div class="icta-b"><a class="btn btn-p" href="${e(D.intlAdm.apply)}" target="_blank" rel="noopener">Apply online ${ic('ext')}</a><a class="btn btn-o" href="mailto:${e(S.email)}">${ic('mail')} Email the college</a><a class="btn btn-o" href="${href('fee-international')}">International fees</a><a class="adm3-lk" href="${e(off)}" target="_blank" rel="noopener">Official page ${ic('ext')}</a></div></div></section>`; },
  accredX: (g, p) => `<section><p class="lead2" style="margin:0">AMCC’s MBBS programme is recognised by the national regulator, awarded by a public university and approved by the government.</p></section>
    <section><h2>Recognition &amp; affiliation</h2><div class="acc2">
      ${[['BM&DC', 'Bangladesh Medical & Dental Council', 'Regulator', 'Accredits the MBBS programme and registers graduates to practise medicine.', 'assets/images/partners/bmdc.png'], ['BUP', 'Bangladesh University of Professionals', 'Awarding university', 'Awards the MBBS degree to AMCC graduates.', 'assets/images/partners/bup.svg'], ['MOHFW', 'Ministry of Health & Family Welfare', 'Government approval', 'Approved the establishment of the college in 2015.', 'assets/images/partners/mohfw.png']].map(c => `<div><span class="acc2-a"><img src="${e(c[4])}" alt="${e(c[0])}"></span><div><small>${c[2]}</small><h3>${e(c[1])}</h3><p>${e(c[3])}</p></div></div>`).join('')}</div></section>
    <section><h2>What this means for students</h2><ul class="acc2-l">${['Graduates can register with BM&DC to practise in Bangladesh', 'A degree from a public university, BUP', 'Eligible for the one-year rotating internship', 'A pathway to postgraduate training and the Armed Forces Medical Services'].map(x => `<li>${ic('check')}<span>${x}</span></li>`).join('')}</ul></section>
    <section><h2>Related authorities</h2><div class="acc-l">${D.links.map(l => `<a href="${e(l[1])}" target="_blank" rel="noopener"><img src="${e(l[2])}" alt="" loading="lazy"><span>${e(l[0])}</span></a>`).join('')}</div></section>
    <section><div class="note">Certificates and the latest status are published on the official website. <a href="${e(official(p))}" target="_blank" rel="noopener"><b>Open official page</b> ${ic('ext')}</a></div></section>`,
  prospX: (g, p) => `<section><div class="pro"><div class="pro-cover"><img src="${e(S.logo)}" alt=""><b>Prospectus</b><span>MBBS ${e(S.admission.session)}</span><i>Army Medical College Chattogram</i></div>
      <div class="pro-t"><span class="k">Official document</span><h2>AMCC Prospectus ${e(S.admission.session)}</h2><p>Everything a candidate and guardian should know about AMCC in one document: the programme, admission rules, fees, campus life and facilities.</p>
        <div class="pro-m"><span>${ic('file')} PDF</span><span>${ic('globe')} English</span><span>${ic('cal')} Session ${e(S.admission.session)}</span></div>
        <div class="adm3-b"><a class="btn btn-p" href="${e(official(p))}" target="_blank" rel="noopener">Download prospectus ${ic('ext')}</a><a class="adm3-lk" href="${href('admission-process')}">Admission process ${ic('arrow')}</a></div></div></div></section>
    <section>${sh('Preview', 'Prospectus at a glance', 'The official prospectus of Army Medical College Chattogram. Tap the image to open it full size.')}<a class="pro-img" href="${e(D.prospectusImg)}" target="_blank" rel="noopener"><img src="${e(D.prospectusImg)}" alt="Prospectus of Army Medical College Chattogram" loading="lazy"></a></section>
    <section><h2>What’s inside</h2><ol class="tgrid">${['About AMCC and its vision', 'MBBS curriculum and phases', 'Eligibility and admission rules', 'Fee structure and payment', 'Residential life and code of conduct', 'Facilities and clinical training'].map((t2, k) => `<li><span class="tn">${String(k + 1).padStart(2, '0')}</span><span>${t2}</span></li>`).join('')}</ol></section>
    <section><h2>For guardians</h2><div class="fx-f">
      <div>${ic('users')}<b>Experienced faculty</b><span>Teachers drawn from the Armed Forces Medical Services and civil academia.</span></div>
      <div>${ic('shield')}<b>Safe residential life</b><span>Separate, secure dormitories inside Chattogram Cantonment.</span></div>
      <div>${ic('hospital')}<b>Clinical learning</b><span>Bedside teaching at CMH Chattogram.</span></div>
      <div>${ic('award')}<b>Discipline &amp; values</b><span>A structured daily routine guided by the motto “Learn to Serve”.</span></div></div></section>`,
  feeX: (g, p) => { const L = g.k === 'local', a = S.admission, F = D.fees, B = F.bank, I = F.intl;
    const bank = `<dl class="fee-bank"><div><dt>Bank</dt><dd>${e(B.bank)}</dd></div><div><dt>Branch</dt><dd>${e(B.branch)}</dd></div><div><dt>Account name</dt><dd>${e(B.name)}</dd></div><div><dt>Account number</dt><dd class="mono">${e(B.no)}</dd></div>${L ? '' : `<div><dt>SWIFT code</dt><dd class="mono">${e(B.swift)}</dd></div>`}</dl>`;
    const table = L
      ? `<div class="tbl-wrap"><table class="tbl marks fee-tbl"><thead><tr><th>Payment</th>${F.local.cols.map((c, i) => `<th class="num"><span class="hl">${e(c)}</span><span class="hs">${i ? 'Civilian' : 'Army family'}</span></th>`).join('')}</tr></thead>
        <tbody>${F.local.rows.map(r => `<tr><td>${e(r[0])}</td><td class="num">Tk ${e(r[1])}</td><td class="num">Tk ${e(r[2])}</td></tr>`).join('')}</tbody>
        <tfoot><tr><td>Total (5 years)</td><td class="num">Tk ${e(F.local.total[0])}</td><td class="num">Tk ${e(F.local.total[1])}</td></tr></tfoot></table></div>`
      : `<div class="tbl-wrap"><table class="tbl marks fee-tbl"><thead><tr><th>Instalment</th><th class="hide-m">When</th><th class="num">Amount (US$)</th></tr></thead>
        <tbody>${I.rows.map(r => `<tr><td>${e(r[0])}</td><td class="hide-m">${e(r[1])}</td><td class="num">$${e(r[2])}</td></tr>`).join('')}</tbody>
        <tfoot><tr><td>Total (5 years)</td><td class="hide-m"></td><td class="num">$${e(I.total)}</td></tr></tfoot></table></div>`;
    return `<section><div class="fee-h"><div><span class="k">${L ? 'Bangladeshi candidates' : 'Foreign candidates'}</span><h2>${L ? 'Fees for local students' : 'Fees for international students'}</h2><p>${L ? 'MBBS course fees, payable in five instalments over the course.' : `MBBS course package for session ${e(I.session)}, payable in six instalments.`}</p></div>
      <a class="btn btn-p" href="${e(official(p))}" target="_blank" rel="noopener">${ic('file')} Official fee notice</a></div></section>
    <section><div class="fee-sum">${L
      ? `<div><small>Total, children of Army personnel</small><b>Tk ${e(F.local.total[0])}</b></div><div><small>Total, children of civilians</small><b>Tk ${e(F.local.total[1])}</b></div><div><small>Admission test fee</small><b>${e(a.fee)}</b></div>`
      : `<div><small>Total 5-year package</small><b>US$ ${e(I.total)}</b></div><div><small>Booking fee</small><b>US$ ${e(I.rows[0][2])}</b></div><div><small>Beyond 5 years</small><b>US$ ${e(I.extra)} <span>/ month</span></b></div>`}</div></section>
    <section><h2>Fee schedule</h2>${table}<p class="fee-note">${L ? 'All amounts in Bangladeshi taka.' : `As published for session ${e(I.session)}. Fees may be revised for later sessions; check the latest notice before paying.`}</p></section>
    ${L ? '' : `<section><h2>What the package covers</h2><ul class="fee-cov">${I.covers.map(c => `<li>${ic('check')}${e(c)}</li>`).join('')}</ul></section>`}
    <section><h2>How to pay</h2><p>${L ? 'Fees must be deposited to the following bank account only.' : 'Fees must be remitted to the following bank account only.'}</p>${bank}</section>
    <section><h2>Good to know</h2><ul class="ogrid idocs">${(L
      ? [`The admission test fee of ${a.fee} is non-refundable and is paid through Teletalk when applying`, 'Keep every bank deposit slip until admission is complete', 'Fees are set by the college authority and may be revised for a new session', 'Instalments are due at the start of each academic year']
      : [`The internship fee of US$ ${I.internship} is refunded during the internship year, at US$ 166.66 a month`, `Students who need more than five years pay US$ ${I.extra} for each extra month`, 'The booking fee is paid before admission to confirm the seat', 'Keep every remittance receipt until admission is complete']).map(x => `<li>${ic('check')}<span>${e(x)}</span></li>`).join('')}</ul></section>
    ${L ? '' : `<section><h2>Authorised representative</h2><div class="fee-ag"><div><b>${e(I.agent.name)}</b><span>${e(I.agent.addr)}</span><span>${e(I.agent.services)}</span></div><div class="fee-ag-c">${I.agent.phones.map(n => `<a href="tel:${e(n.replace(/[^+\d]/g, ''))}">${ic('phone')}${e(n)}</a>`).join('')}<a href="${e(I.agent.web)}" target="_blank" rel="noopener">${ic('globe')}fortuneedu.org</a></div></div></section>`}
    <section><div class="icta"><div><b>Questions about fees?</b><span>${L ? 'Call the college office during working hours.' : 'Write to the college office by email.'}</span></div><div class="icta-b">${L ? `<a class="btn btn-p" href="tel:${e(S.phone.replace(/[^+\d]/g, ''))}">${ic('phone')} Call the office</a>` : `<a class="btn btn-p" href="mailto:${e(S.email)}">${ic('mail')} Email the office</a>`}<a class="btn btn-o" href="${href(L ? 'admission-process' : 'international')}">${L ? 'Admission process' : 'International students'}</a></div></div></section>`;
  },
  careerX: (g, p) => { const jobs = D.news.filter(n => /recruit|vacanc|job|circular|appoint|নিয়োগ/i.test(n.t));
    return `<section><div class="adm3 car-h"><div class="adm3-l"><span class="k">Careers at AMCC</span><h2>Teach, heal and serve with us</h2>
      <p>Join a growing medical college of the Bangladesh Army, where faculty and staff shape the next generation of doctors.</p>
      <div class="adm3-b"><a class="btn btn-p" href="${href('notice')}">${ic('bell')} See job circulars</a><a class="adm3-lk" href="${e(official(p))}" target="_blank" rel="noopener">Official career page ${ic('ext')}</a></div></div>
      <ul class="adm3-d"><li class="hd">At a glance</li><li><small>Employer</small><b>Army Medical College Chattogram</b></li><li><small>Location</small><b>Chattogram Cantonment</b></li><li><small>How vacancies are announced</small><b>Notice Board &amp; official website</b></li></ul></div></section>
    <section><h2>Current openings</h2>${jobs.length ? `<div class="car-j">${jobs.map(n => `<a href="${e(n.u)}" target="_blank" rel="noopener"><span><small>${e(fdate(n))}</small><b>${t(n.t)}</b></span>${ic('arrow')}</a>`).join('')}</div>`
      : `<div class="car-e">${ic('file')}<div><b>No open positions right now</b><span>New circulars are published on the Notice Board. Please check back regularly.</span></div><a class="btn btn-o" href="${href('notice')}">Notice Board</a></div>`}</section>
    <section><h2>Who we hire</h2><div class="car-r">${[['cap', 'Faculty', 'Professors, associate and assistant professors, and lecturers across all 11 departments.'], ['hospital', 'Medical officers', 'Clinicians for teaching, laboratories and student health.'], ['building', 'Administrative staff', 'Office, accounts, library and IT positions.'], ['users', 'Support staff', 'Technical, laboratory and campus support roles.']].map(r => `<div>${ic(r[0])}<b>${r[1]}</b><span>${r[2]}</span></div>`).join('')}</div></section>
    <section><h2>Why work at AMCC</h2><div class="fx-f">
      <div>${ic('shield')}<b>A mission that matters</b><span>Be part of “Learn to Serve”, training doctors for the nation.</span></div>
      <div>${ic('award')}<b>Academic growth</b><span>Teaching, research and publishing through the Journal of AMCC.</span></div>
      <div>${ic('pin')}<b>A secure campus</b><span>Work inside Chattogram Cantonment among the green hills.</span></div>
      <div>${ic('users')}<b>A professional community</b><span>Colleagues from the Armed Forces Medical Services and civil academia.</span></div></div></section>
    <section><h2>How to apply</h2><ol class="isteps">
      <li><b>Find a circular</b><span>Check the Notice Board or official website for open posts.</span></li>
      <li><b>Check requirements</b><span>Read the qualifications, experience and deadline in the circular.</span></li>
      <li><b>Submit your application</b><span>Apply exactly as the circular instructs, with the documents listed.</span></li>
      <li><b>Selection</b><span>Shortlisted candidates are called for a test and/or interview.</span></li></ol></section>
    <section><div class="icta"><div><b>Questions about a vacancy?</b><span>Contact the college office during working hours.</span></div><div class="icta-b"><a class="btn btn-p" href="mailto:${e(S.email)}">${ic('mail')} Email the college</a><a class="btn btn-o" href="tel:${e(S.phone.replace(/\s/g, ''))}">${ic('phone')} ${e(S.phoneDisplay)}</a></div></div></section>`; },
  resultX: (g, p) => { const rs = D.news.filter(n => /result|merit|ফলাফল|মেধা/i.test(n.t));
    return `<section><div class="adm3 car-h"><div class="adm3-l"><span class="k">Results</span><h2>Find your result</h2>
      <p>Professional examination results and admission merit lists, published as official notices.</p>
      <div class="adm3-b"><a class="btn btn-p" href="${e(official(p))}" target="_blank" rel="noopener">Official result page ${ic('ext')}</a><a class="adm3-lk" href="${href('notice')}">Notice Board ${ic('arrow')}</a></div></div>
      <ul class="adm3-d"><li class="hd">Where results come from</li><li><small>Professional MBBS exams</small><b>Bangladesh University of Professionals</b></li><li><small>Admission test</small><b>AFMC joint admission merit list</b></li><li><small>Internal assessments</small><b>College notice</b></li></ul></div></section>
    <section><h2>Result types</h2><div class="res-c">
      <a href="${e(official(p))}" target="_blank" rel="noopener"><span class="res-i">${ic('cap')}</span><div><small>For cadets</small><b>Professional examinations</b><span>First, Second, Third and Final Professional MBBS results.</span></div>${ic('arrow')}</a>
      <a href="${href('admission-process')}"><span class="res-i">${ic('award')}</span><div><small>For candidates</small><b>Admission results</b><span>Merit and waiting lists after each admission test.</span></div>${ic('arrow')}</a></div></section>
    <section><h2>Latest result notices</h2>${rs.length ? `<div class="car-j">${rs.map(n => `<a href="${e(n.u)}" target="_blank" rel="noopener"><span><small>${e(fdate(n))}</small><b>${t(n.t)}</b></span>${ic('arrow')}</a>`).join('')}</div>`
      : `<div class="car-e">${ic('bell')}<div><b>No result published yet</b><span>New results appear on the Notice Board as soon as they are released.</span></div><a class="btn btn-o" href="${href('notice')}">Notice Board</a></div>`}</section>
    <section><h2>How to check your result</h2><ol class="isteps">
      <li><b>Open the notice</b><span>Find the result notice on the Notice Board or official result page.</span></li>
      <li><b>Download the PDF</b><span>Results are usually published as a PDF list.</span></li>
      <li><b>Search your roll</b><span>Use your roll or registration number to find your entry.</span></li>
      <li><b>Follow next steps</b><span>Read any instructions for admission, re-examination or viva.</span></li></ol></section>
    <section><div class="icta"><div><b>Problem with a result?</b><span>Contact the college office during working hours.</span></div><div class="icta-b"><a class="btn btn-p" href="tel:${e(S.phone.replace(/\s/g, ''))}">${ic('phone')} ${e(S.phoneDisplay)}</a><a class="btn btn-o" href="mailto:${e(S.email)}">${ic('mail')} Email</a></div></div></section>`; },
  magX: (g, p) => `<section><div class="pro"><div class="pro-cover"><img src="${e(S.logo)}" alt=""><b>AMCC Magazine</b><span>Student publication</span><i>Army Medical College Chattogram</i></div>
      <div class="pro-t"><span class="k">Student publication</span><h2>The AMCC Magazine</h2><p>The voice and creativity of AMCC cadets: stories, poems, essays, artwork and photographs from campus life, published by the college.</p>
        <div class="pro-m"><span>${ic('file')} PDF issues</span><span>${ic('globe')} English &amp; Bangla</span><span>${ic('users')} By cadets &amp; faculty</span></div>
        <div class="adm3-b"><a class="btn btn-p" href="mailto:${e(S.email)}?subject=Magazine%20contribution">${ic('mail')} Submit your work</a><a class="adm3-lk" href="javascript:void(0)" onclick="document.getElementById('mag-archive').scrollIntoView({behavior:'smooth'})">Browse issues ${ic('arrow')}</a></div></div></div></section>
    <section><h2>What’s inside</h2><div class="car-r">${[['file', 'Stories & essays', 'Short fiction, reflections and experiences from medical life.'], ['heart', 'Poetry', 'Poems in English and Bangla by cadets.'], ['compass', 'Photography & art', 'Campus moments, sketches and paintings.'], ['users', 'Campus news', 'Events, achievements and voices from every batch.']].map(r => `<div>${ic(r[0])}<b>${r[1]}</b><span>${r[2]}</span></div>`).join('')}</div></section>
    <section><h2>How to contribute</h2><ol class="isteps">
      <li><b>Create your piece</b><span>Write, draw or photograph something original.</span></li>
      <li><b>Prepare the file</b><span>Text as Word or PDF, images as high-resolution JPG.</span></li>
      <li><b>Send it in</b><span>Email it to the college office with your name and batch.</span></li>
      <li><b>Editorial review</b><span>Selected work is edited and published in the next issue.</span></li></ol></section>
    <section id="mag-archive"><h2>Issue archive</h2><div class="car-e">${ic('book')}<div><b>Issues will be published here</b><span>Past and new issues of the magazine will be available to read and download as PDF.</span></div><a class="btn btn-o" href="${href('notice')}">Notice Board</a></div></section>`,
  alumniX: (g, p) => `<section><div class="adm3 car-h"><div class="adm3-l"><span class="k">Alumni</span><h2>Once AMCC, always AMCC</h2>
      <p>Our graduates carry “Learn to Serve” into hospitals, the Armed Forces Medical Services and communities across Bangladesh.</p>
      <div class="adm3-b"><a class="btn btn-p" href="mailto:${e(S.email)}?subject=Alumni%20registration">${ic('mail')} Register as alumni</a><a class="adm3-lk" href="${href('news')}">Alumni news ${ic('arrow')}</a></div></div>
      <ul class="adm3-d"><li class="hd">At a glance</li><li><small>Batches admitted</small><b>12 since 2015</b></li><li><small>Graduated batches</small><b>Six, at the time of the CEO’s message</b></li><li><small>Internship</small><b>CMH Chattogram</b></li></ul></div></section>
    <section><h2>Where graduates go</h2><div class="car-r">${[['hospital', 'Internship', 'A one-year rotating internship at CMH Chattogram.'], ['shield', 'Armed Forces', 'Commission in the Army Medical Corps and other services.'], ['cap', 'Postgraduate study', 'FCPS, MD, MS and other specialist training.'], ['heart', 'Practice & service', 'Hospitals, clinics and public health across the country.']].map(r => `<div>${ic(r[0])}<b>${r[1]}</b><span>${r[2]}</span></div>`).join('')}</div></section>
    <section><h2>Stay connected</h2><div class="res-c">
      <a href="mailto:${e(S.email)}?subject=Alumni%20details%20update"><span class="res-i">${ic('users')}</span><div><small>Keep in touch</small><b>Update your details</b><span>Send your current posting and contact details to the college.</span></div>${ic('arrow')}</a>
      <a href="mailto:${e(S.email)}?subject=Alumni%20news"><span class="res-i">${ic('award')}</span><div><small>Celebrate</small><b>Share your news</b><span>Degrees, postings, publications and achievements.</span></div>${ic('arrow')}</a>
      <a href="mailto:${e(S.email)}?subject=Alumni%20mentoring"><span class="res-i">${ic('compass')}</span><div><small>Give back</small><b>Mentor current cadets</b><span>Guide students on careers and postgraduate study.</span></div>${ic('arrow')}</a>
      <a href="${href('news')}"><span class="res-i">${ic('cal')}</span><div><small>Come back</small><b>Events &amp; reunions</b><span>Follow News &amp; Events for alumni gatherings.</span></div>${ic('arrow')}</a></div></section>`,
  medQuote: g => { const q = D.deptQuotes[g.k]; return q ? `<section><figure class="qcard"><span class="qm" aria-hidden="true">“</span><blockquote>${e(q.t)}</blockquote><figcaption><b>${e(q.a)}</b>${q.r ? ` · ${e(q.r)}` : ''}</figcaption></figure></section>` : ''; },
  quote: g => { const p = person(g.person); return p && p.quote ? `<section><figure class="qcard"><span class="qm" aria-hidden="true">“</span><blockquote>${e(p.quote)}</blockquote><figcaption><b>${e(pname(p))}</b> · ${e(p.post)}</figcaption></figure></section>` : ''; },
  motto: g => `<section class="motto" style="--bg:url('${e(absu((D.campus[1] || D.campus[0]).img))}')"><span class="k">${e(g.small)}</span><h2>${e(g.en)}</h2><div class="bn">${e(g.bn)}</div></section>`,
  ideology: g => `<section><h2>${e(g.title)}</h2><div class="grid g3">${g.items.map((x, k) => `<div class="vcard"><span class="vn">0${k + 1}</span>${ic(x[0])}<h3>${e(x[1])}</h3><p>${e(x[2])}</p></div>`).join('')}</div></section>`,
  values: g => `<section><h2>${e(g.title)}</h2><div class="vlist">${g.items.map(x => `<div>${ic(x[0])}<span><b>${e(x[1])}</b><small>${e(x[2])}</small></span></div>`).join('')}</div></section>`,
  lifeStrip: g => { const pics = imgPool();
    return `<section><h2>A day at AMCC</h2><p class="muted dsub">From reveille to sunset: how a cadet's day unfolds.</p><ol class="day">${g.items.map((x, k) => { const tm = ['06:00','08:00','11:30','16:00','18:30'][k] || '', im = [pics[5] && pics[5][0], 'assets/images/departments/anatomy.jpg', 'assets/images/departments/medicine.jpg', pics[6] && pics[6][0], pics[1] && pics[1][0]][k] || (pics[k] || [])[0];
        return `<li><span class="dt">${tm}</span><span class="dd" aria-hidden="true"></span><article><div class="dimg">${im ? `<img src="${e(im)}" alt="" loading="lazy">` : ''}<span class="dic">${ic(x[0])}</span></div><div class="dtx"><b>${e(x[1])}</b><span>${e(x[2])}</span></div></article></li>`; }).join('')}</ol></section>
      <section><h2>Moments from campus</h2><div class="mosaic">${pics.slice(0, 5).map(([src, cap]) => `<figure><img src="${e(src)}" alt="${e(cap)}" loading="lazy"><figcaption>${t(cap)}</figcaption></figure>`).join('')}</div></section>`; },
  gallery: g => `<section><h2>Photo gallery</h2><div class="mosaic">${imgPool().slice(0, g.limit && g.limit < 9 ? 5 : 9).map(([src, cap]) => `<figure><img src="${e(src)}" alt="${e(cap)}" loading="lazy"><figcaption>${t(cap)}</figcaption></figure>`).join('')}</div></section>`,
  facilityCards: () => `<section><h2>Facilities</h2><div class="grid g3">${D.facilityCards.map(f => `<a class="box fbox fcl" href="${href(f[5] || 'library')}">${ic(f[0])}<h3>${e(f[2])}</h3><p class="muted">${e(f[3])}</p><span class="go">Learn more</span></a>`).join('')}</div></section>`,
  cards: g => `<section><div class="grid g3">${g.items.map(x => `<div class="box fbox">${ic(x[0])}<h3>${e(x[1])}</h3><p class="muted">${e(x[2])}</p></div>`).join('')}</div></section>`
});
function newsCard2(n) { return `<a class="ncard" href="${e(n.u)}" target="_blank" rel="noopener"><span class="ni">${first(n.img) ? `<img src="${e(first(n.img))}" alt="" loading="lazy">` : ''}<span class="tag ${n.k === 'Notice' ? 'notice' : 'news'}">${e(n.k)}</span></span>
  <span class="b"><span class="meta">${ic('cal')} ${e(fdate(n))}</span><h3>${t(n.t)}</h3>${n.x ? `<p>${t(n.x)}</p>` : ''}</span></a>`; }

SEG.message = g => { const p = person(g.person), m = D.messages[p.message] || [], others = ['chairman', 'ceo', 'principal'].filter(x => x !== p.message).map(person).filter(Boolean);
  return `<section class="msg2">
    <aside class="mp"><div class="mpi"><img src="${e(first(p.photo))}" alt="${e(pname(p))}"></div>
      <div class="mpb"><span class="post">${e(p.post)}</span><b>${e(pname(p))}</b>${p.post2 ? `<span class="p2">${e(p.post2)}</span>` : ''}</div>
      ${p.quals ? `<div class="mpq2"><small>Decorations &amp; qualifications</small><span>${e(p.quals.split(/,\s*/).join(', '))}</span></div>` : ''}
      <a class="mpl" href="#/staff/${e(p.id)}">View full profile ${ic('arrow')}</a></aside>
    <div class="mt">${p.quote ? `<figure class="qcard"><span class="qm" aria-hidden="true">“</span><blockquote>${e(p.quote)}</blockquote></figure>` : ''}
      <article class="letter"><span class="lk">Message from the ${e(p.post.split(',')[0])}</span>${m.map(x => `<p>${e(x)}</p>`).join('')}
        <footer class="sig"><span class="sl"></span><b>${e(pname(p))}</b><span>${e(p.post)}</span><span>Army Medical College Chattogram</span></footer></article>
      ${others.length ? `<div class="pn om">${others.map(o => `<a href="${href(o.message)}"><span class="oa">${avatar({ ...o, photo: small(o.photo) })}</span><span><small>${e(o.post.split(',')[0])}'s message</small><b>${e(pname(o))}</b></span></a>`).join('')}</div>` : ''}
    </div></section>`; };
