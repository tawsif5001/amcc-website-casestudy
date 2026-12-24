/* AMCC — Inner-page segment renderers. */
'use strict';

/* ---------- segment renderers (inner pages) ---------- */
const SEG = {
  story: () => `<section><h2>${e(D.about.title)}</h2><div class="prose">${D.about.text.map(p => `<p>${e(p)}</p>`).join('')}</div>
    <div class="grid g2" style="margin:28px 0">${D.campus.map(c => `<figure class="campus-img" style="margin:0"><img src="${e(c.img)}" alt="${e(c.cap)}"></figure>`).join('')}</div>
    <div class="tbl-wrap"><table class="tbl"><tbody>${D.story.map(s => `<tr><th style="width:180px;text-transform:none;letter-spacing:0;font-size:calc(14.5px * var(--fs));color:var(--navy)">${e(s[0])}</th><td>${e(s[2])}</td></tr>`).join('')}</tbody></table></div></section>`,
  stats: g => `<section><h2>${e(g.title || 'At a glance')}</h2>${statsBlock()}</section>`,
  leaders: () => `<section><h2>Leadership</h2><div class="grid g3">${['chairman', 'ceo', 'principal'].map(person).filter(Boolean).map(leaderCard).join('')}</div></section>`,
  videos: () => `<section><h2>Videos</h2>${videoGrid(D.videos)}</section>`,
  motto: g => `<section><div class="box ln" style="text-align:center;padding:40px"><span class="k">${e(g.small)}</span><h2 style="border:0;padding:0;margin:0;font-size:2rem">${e(g.en)}</h2><div class="bn muted" style="font-size:calc(20px * var(--fs));margin-top:6px">${e(g.bn)}</div></div></section>`,
  ideology: g => `<section><h2>${e(g.title)}</h2>${boxes(g.items)}</section>`,
  values: g => `<section><h2>${e(g.title)}</h2>${boxes(g.items)}</section>`,
  governance: g => `<section><h2>${e(g.title)}</h2><p class="muted">${e(g.lead)}</p>${boxes(g.items)}</section>`,
  accred: g => `<section><h2>${e(g.title)}</h2>${boxes(g.items)}</section>`,
  cards: g => `<section>${boxes(g.items)}</section>`,
  lifeStrip: g => `<section><h2>A day at AMCC</h2>${boxes(g.items)}</section>`,
  quote: g => { const p = person(g.person); return p && p.quote ? `<section><blockquote class="quote"><p>“${e(p.quote)}”</p><cite>— ${e(pname(p))}, ${e(p.post)}</cite></blockquote></section>` : ''; },
  medQuote: g => `<section>${quoteBlock(D.deptQuotes[g.k])}</section>`,
  facilityCards: () => `<section><h2>Facilities</h2><div class="grid g3">${D.facilityCards.map(f => `<a class="box fbox fcl" href="${href(f[5] || 'library')}">${ic(f[0])}<h3>${e(f[2])}</h3><p class="muted">${e(f[3])}</p><span class="go">Learn more</span></a>`).join('')}</div></section>`,
  gallery: g => `<section><h2>Photo gallery</h2>${gallery(D.gallery.slice(0, g.limit || 99))}</section>`,
  officialLink: (g, p) => `<section><div class="note">Full and current details are published on the official website. <a href="${e(official(p))}" target="_blank" rel="noopener"><b>${e(g.label || 'Open official page')}</b> ${ic('ext')}</a></div></section>`,

  deptTabs: () => {
    const groups = [['Pre-clinical', 'pre'], ['Para-clinical', 'para'], ['Clinical', 'cli']];
    return `<section><p class="muted">The MBBS curriculum at AMCC follows the Bangladesh Medical & Dental Council (BM&DC) syllabus, delivered across ${D.departments.length} departments in four phases.</p></section>` +
      groups.map(([n, c]) => { const l = D.departments.filter(d => d.cat === c); return l.length ? `<section><h2>${n} departments</h2>${deptList(l)}</section>` : ''; }).join('') +
      (D.departments.some(d => !['pre', 'para', 'cli'].includes(d.cat)) ? `<section><h2>Other departments</h2>${deptList(D.departments.filter(d => !['pre', 'para', 'cli'].includes(d.cat)))}</section>` : '');
  },
  deptOrbit: (g, p) => { const d = D.departments.find(x => x.id === p.dept); return `<section><h2>Overview</h2><div class="prose"><p>${e(d.blurb)}</p><p>${e(p.lead)}</p></div></section>`; },
  deptFacts: (g, p) => { const d = D.departments.find(x => x.id === p.dept); return `<section><h2>What students learn</h2>
    <div class="grid g2"><div><ul class="ticks">${d.topics.map(x => `<li>${e(x)}</li>`).join('')}</ul></div>
    <div class="box"><dl class="dl" style="margin:0"><dt>Phase</dt><dd>${e(d.phase)}</dd><dt>Teaching facilities</dt><dd>${e(d.where)}</dd>${d.head ? `<dt>Head</dt><dd>${e(d.head)}</dd>` : ''}</dl></div></div></section>`; },
  deptPeople: (g, p) => { const l = D.people.filter(x => x.dept === p.dept); return `<section><h2>Faculty</h2>${l.length ? `<div class="grid g2">${l.map(personRow).join('')}</div>` : '<div class="empty">Faculty list will be published soon.</div>'}</section>`; },
  deptContact: (g, p) => { const c = D.departments.find(x => x.id === p.dept).contact || {}; const any = c.phone || c.email || c.room;
    return `<section><h2>Contact</h2>${any ? `<dl class="dl">${c.phone ? `<dt>Phone</dt><dd><a href="tel:${e(c.phone)}">${e(c.phone)}</a></dd>` : ''}${c.email ? `<dt>Email</dt><dd><a href="mailto:${e(c.email)}">${e(c.email)}</a></dd>` : ''}${c.room ? `<dt>Room</dt><dd>${e(c.room)}</dd>` : ''}${c.hours ? `<dt>Hours</dt><dd>${e(c.hours)}</dd>` : ''}</dl>`
      : `<p class="muted">Please contact the college office: <a href="tel:${e(S.phone.replace(/\s/g, ''))}">${e(S.phoneDisplay)}</a> · <a href="mailto:${e(S.email)}">${e(S.email)}</a></p>`}</section>`; },
  deptNav: (g, p) => { const i = D.departments.findIndex(x => x.id === p.dept), a = D.departments[i - 1], b = D.departments[i + 1];
    return `<section style="display:flex;justify-content:space-between;gap:16px;border-top:1px solid var(--line);padding-top:24px">${a ? `<a href="${href(a.id)}">← ${e(deptTitle(a.id))}</a>` : '<span></span>'}${b ? `<a href="${href(b.id)}">${e(deptTitle(b.id))} →</a>` : ''}</section>`; },
  deptDirectory: () => `<section><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Department</th><th>Phase</th><th>Phone</th><th>Email</th></tr></thead><tbody>${D.departments.map(d => `<tr><td><a href="${href(d.id)}">${e(deptTitle(d.id))}</a></td><td>${e(d.phase)}</td><td>${d.contact && d.contact.phone ? e(d.contact.phone) : '<span class="muted">Via college office</span>'}</td><td>${d.contact && d.contact.email ? e(d.contact.email) : '<span class="muted">—</span>'}</td></tr>`).join('')}</tbody></table></div>
    <p class="muted small" style="margin-top:14px">College office: <a href="tel:${e(S.phone.replace(/\s/g, ''))}">${e(S.phone)}</a> · ${e(S.hours.label)}</p></section>`,

  people: g => {
    let l = g.pick ? D.people.filter(p => p.group.includes(g.pick)) : D.people;
    if (!l.length) return `<section><h2>${e(g.title)}</h2><div class="empty">${e(g.empty || 'Profiles will be published soon.')}</div></section>`;
    if (g.cards === 'hero' && g.pick === 'governance') return `<section><h2>${e(g.title)}</h2><div class="grid g3">${l.map(leaderCard).join('')}</div></section>`;
    const groups = g.filter ? [...new Set(D.people.flatMap(p => p.group))] : [];
    const label = { governance: 'Leadership', editorial: 'Editorial board', faculty: 'Faculty', trustees: 'Trustees' };
    return `<section><h2>${e(g.title)}</h2>${g.filter ? `<div class="filters" data-filter>${['all', ...groups].map((x, i) => `<button class="chip${i ? '' : ' on'}" data-f="${x}">${e(x === 'all' ? 'All' : label[x] || x)}</button>`).join('')}</div>` : ''}
      <div class="grid g2">${l.map(p => `<div data-g="${e(p.group.join(' '))}">${personRow(p)}</div>`).join('')}</div></section>`;
  },
  message: g => { const p = person(g.person), m = D.messages[p.message] || [];
    return `<section class="msg"><div><div class="ph"><img src="${e(first(p.photo))}" alt="${e(pname(p))}"></div>
      <div class="who"><b>${e(pname(p))}</b><span>${e(p.quals)}</span><span>${e(p.post)}</span>${p.post2 ? `<span>${e(p.post2)}</span>` : ''}</div></div>
      <div class="txt">${p.quote ? `<blockquote>${e(p.quote)}</blockquote>` : ''}${m.map(x => `<p>${e(x)}</p>`).join('')}</div></section>`; },
  org: () => { const c = person('chairman'), o = person('ceo'), pr = person('principal');
    return `<section><div class="org">
      <div class="n m"><b>Governing Body</b><span>Chairman: ${e(pname(c))}</span></div><div class="v"></div>
      <div class="n"><b>Chief Executive Officer</b><span>${e(pname(o))}</span></div><div class="v"></div>
      <div class="n"><b>Principal</b><span>${e(pname(pr))}</span></div><div class="v"></div>
      <div class="row"><div class="n"><b>Academic departments</b><span>${D.departments.length} departments</span></div><div class="n"><b>Administration</b><span>Office & accounts</span></div><div class="n"><b>Library & JAMCC</b><span>Library, e-library, journal</span></div><div class="n"><b>Student affairs</b><span>Hostels, games & welfare</span></div></div>
    </div></section>`; },
  tour: g => `<section><div class="grid g2">${D.campus.map(c => `<figure class="campus-img" style="margin:0"><img src="${e(c.img)}" alt="${e(c.cap)}"><figcaption class="meta" style="padding:10px 14px">${e(c.cap)}</figcaption></figure>`).join('')}</div></section>` + SEG.facilityCards(),
  admissionBoard: g => `<section><h2>Admission ${e(S.admission.session)}: key dates</h2>${keyDates()}</section>` + (g.eligibility ? `<section><h2>Eligibility</h2><p>${e(g.eligibility)}</p></section>
    <section><h2>Admission test: ${g.total} marks (MCQ)</h2><div class="tbl-wrap" style="max-width:520px"><table class="tbl marks"><thead><tr><th>Subject</th><th style="text-align:right">Marks</th></tr></thead><tbody>${g.marks.map(m => `<tr><td>${e(m[0])}</td><td>${m[1]}</td></tr>`).join('')}<tr><td><b>Total</b></td><td>${g.total}</td></tr></tbody></table></div><p class="note" style="margin-top:16px">${e(g.note)}</p></section>` : ''),
  journey: g => `<section><h2>${e(g.title)}</h2>${phases(g.items)}</section>`,
  notices: g => `<section><h2>Notices</h2>${noticeTable(D.news.filter(n => n.k === 'Notice').slice(0, g.limit || 99))}</section>`,
  noticeBoard: () => `<section>${noticeTable(D.news, true)}</section>`,
  newsList: () => `<section><div class="grid g3">${D.news.map(newsCard).join('')}</div></section>`,
  libraryIntro: () => `<section><h2>About the library</h2><div class="split top"><div class="prose"><p>${e(D.facilityCards[0][3])}</p><p>The library supports the MBBS curriculum with textbooks, reference atlases, national and international journals, theses and the college's own journal, JAMCC. Students and faculty also have access to online biomedical databases.</p></div>
    <div class="box"><dl class="dl" style="margin:0"><dt>Opening hours</dt><dd>${e(S.hours.label)}</dd><dt>Journal office</dt><dd>${e(S.journalOffice.address)}</dd><dt>Phone</dt><dd>${e(S.journalOffice.phone)}</dd></dl></div></div></section>`,
  elib: g => { const L = D.library, items = g.compact ? L.items.slice(0, 8) : L.items;
    return `<section data-lib><h2>${g.compact ? 'From the catalogue' : 'Catalogue'}</h2>
    ${g.compact ? '' : `<div class="filters"><input class="search" type="search" placeholder="Search title or author" aria-label="Search the catalogue" data-q>${['all', ...L.cats.map(c => c.id)].map((c, i) => `<button class="chip${i ? '' : ' on'}" data-c="${c}">${e(c === 'all' ? 'All' : L.cats.find(x => x.id === c).n)}</button>`).join('')}</div>`}
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Title</th><th class="hide-s">Author</th><th class="hide-s">Type</th><th>Year</th></tr></thead><tbody>
    ${items.map(i => `<tr data-t="${e(i.type)}" data-s="${e((i.title + ' ' + (i.author || '')).toLowerCase())}"><td>${i.url ? `<a href="${e(i.url)}" target="_blank" rel="noopener">${e(i.title)}</a>` : e(i.title)}${i.shelf ? `<div class="meta">Shelf ${e(i.shelf)}</div>` : ''}</td><td class="hide-s">${e(i.author || '')}</td><td class="hide-s"><span class="tag">${e((L.cats.find(c => c.id === i.type) || { n: i.type }).n)}</span></td><td>${e(i.year || '')}</td></tr>`).join('')}
    </tbody></table></div>${g.compact ? `<p style="margin-top:16px">${moreLink('#/e-library', 'Browse the full e-library')}</p>` : ''}</section>`; },
  resources: () => `<section><h2>Online databases</h2><div class="grid g2">${D.library.resources.map(r => `<a class="box dbl" href="${e(r[1])}" target="_blank" rel="noopener"><span class="dbl-i">${ic('ext')}</span><h3>${e(r[0])}</h3><p class="muted">${e(r[2])}</p></a>`).join('')}</div></section>`,
  journalIssue: (g, p) => { const j = issue(); return `<section><div class="jr"><img src="${e(j.cover)}" alt="Cover: ${e(j.title)} ${e(j.vol)}">
    <div><span class="k">Current issue</span><h2 style="border:0;padding:0">${e(j.title)}</h2>
    <dl class="dl"><dt>Issue</dt><dd>${e(j.vol)}</dd><dt>Published</dt><dd>${e(j.date)}</dd><dt>ISSN</dt><dd>${e(j.issn)}</dd><dt>Status</dt><dd>BMDC approved · Open access</dd></dl>
    <p class="muted">The Journal of Army Medical College, Chattogram (JAMCC) is the college's peer-reviewed journal, publishing original articles, reviews and case reports. Motto: “Transforming Health Care through Research”.</p>
    <a class="btn btn-n" href="${e(official(p))}" target="_blank" rel="noopener">${ic('file')} Read the full issue (PDF)</a></div></div></section>`; },
  articles: () => `<section><h2>In this issue</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Article</th><th class="hide-s">Type</th><th>Page</th></tr></thead><tbody>${articles().map(a => `<tr><td><b style="font-weight:600;color:var(--navy)">${e(a.title)}</b><div class="meta">${e(a.authors || '')}</div></td><td class="hide-s"><span class="tag">${e(a.kind)}</span></td><td>${e(a.jpage || '')}</td></tr>`).join('')}</tbody></table></div></section>`,
  authorGuide: () => `<section><h2>Guidelines for authors</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Article type</th><th>Requirements</th></tr></thead><tbody>${D.authorGuide.map(a => `<tr><td style="font-weight:600;width:200px">${e(a[0])}</td><td>${e(a[1])}</td></tr>`).join('')}</tbody></table></div>
    <ul class="ticks" style="margin-top:20px">${D.authorNotes.map(n => `<li>${e(n)}</li>`).join('')}</ul>
    <div class="note" style="margin-top:20px">Submissions: <a href="mailto:${e(S.journalOffice.email)}">${e(S.journalOffice.email)}</a> · ${e(S.journalOffice.mobile)} · ${e(S.journalOffice.address)}</div></section>`,
  contactWays: () => `<section><div class="grid g3">${D.contactWays.map(c => `<a class="box" href="${e(c.href)}"${ext(c.href)}>${ic(ALIAS[c.id] ? c.id : (c.icon || c.id))}<h3>${e(c.title)}</h3><p style="font-weight:600;color:var(--navy);margin-bottom:6px">${e(c.value)}</p><p class="muted small">${e(c.note || '')}</p></a>`).join('')}</div></section>`,
  reach: () => `<section><h2>How to reach AMCC</h2><p class="muted">Destination: <b>${e(D.reach.destination)}</b></p>
    <div class="tabs" data-tabs>${D.reach.modes.map((m, i) => `<button class="${i ? '' : 'on'}" data-i="${i}">${e(m.label)}</button>`).join('')}</div>
    ${D.reach.modes.map((m, i) => `<div data-pane="${i}"${i ? ' hidden' : ''}><p class="muted small">From ${e(m.from)}</p><ol class="steps">${m.steps.map(s => `<li>${e(s)}</li>`).join('')}</ol></div>`).join('')}
    <div class="note" style="margin-top:20px">${e(D.reach.tip)}</div></section>`,
  mapCard: () => `<section><h2>Map</h2><iframe class="map" title="Map: Army Medical College Chattogram" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(S.mapQuery)}&output=embed"></iframe><p class="muted small" style="margin-top:12px">${e(S.address)}</p></section>`,
  form: () => `<section><h2>Send us a message</h2><form class="form" id="cform" style="max-width:720px">
    <div class="two"><div><label for="f1">Full name</label><input id="f1" name="name" required></div><div><label for="f2">Email</label><input id="f2" name="email" type="email" required></div></div>
    <div class="two"><div><label for="f3">Phone</label><input id="f3" name="phone" type="tel"></div><div><label for="f4">Subject</label><select id="f4" name="subject"><option>Admission</option><option>Academic</option><option>Journal (JAMCC)</option><option>General enquiry</option></select></div></div>
    <div><label for="f5">Message</label><textarea id="f5" name="msg" rows="6" required></textarea></div>
    <div><button class="btn btn-p" type="submit">Send message</button> <span class="muted small" style="margin-left:10px">Opens your email app, addressed to ${e(S.email)}</span></div></form></section>`
};
