/* AMCC — Page templates: home, inner page, staff profile, 404. */
'use strict';

/* ---------- pages ---------- */
function home() {
  const notices = D.news.filter(n => n.k === 'Notice'), news = D.news.filter(n => n.k !== 'Notice');
  const st = admState(), a = S.admission;
  const pre = D.departments.filter(d => d.cat === 'pre').length;
  const journey = P['admission-process'].segments.find(s => s.type === 'journey');
  return `
  <section class="hero hero-sl"><div class="hsl" aria-hidden="true">${['assets/images/hero/campus-building.jpg','assets/images/hero/oath-ceremony.jpg','assets/images/hero/faculty-group.jpg','assets/images/hero/study-tour.jpg','assets/images/hero/rally.jpg'].map((u,i)=>`<span style="background-image:url('${e(u)}');animation-delay:${i*6-1.5}s"></span>`).join('')}</div><div class="wrap">
    <span class="k">Bangladesh Army · Established ${S.est}</span>
    <h1>Army Medical College Chattogram</h1>
    <div class="bnn">${e(S.bn)}</div>
    <p class="lead">MBBS education in Chattogram Cantonment, affiliated with Bangladesh University of Professionals and accredited by BM&DC. Our motto: ${e(S.motto)}.</p>
    <div class="acts"><a class="btn btn-p" href="#/admission-process">Admission ${e(a.session)}</a><a class="btn btn-w" href="#/about">About the college</a></div>
  </div></section>

  <nav class="quick" aria-label="Quick links"><div class="wrap">
    ${[['cap', 'Admission', 'Eligibility & dates', 'admission-process'], ['bell', 'Notice Board', 'Official notices', 'notice'], ['flask', 'Departments', `${D.departments.length} departments`, 'departments'], ['book', 'Library', 'Catalogue & e-library', 'library'], ['file', 'JAMCC', 'College journal', 'journal'], ['pin', 'Contact', 'Find & reach us', 'contact']]
      .map(q => `<a href="${href(q[3])}">${ic(q[0])}<b>${q[1]}</b><span>${q[2]}</span></a>`).join('')}
  </div></nav>

  ${st.k !== 'closed' ? `<div class="abar"><div class="wrap"><b>MBBS Admission ${e(a.session)}:</b> <span>${st.k === 'open' ? `Apply by ${e(fmtD(a.closes))}` : e(st.label)} · Admission test ${e(fmtD(a.test))}</span><a href="${e(a.apply)}" target="_blank" rel="noopener">Apply online</a></div></div>` : ''}

  <section class="sec"><div class="wrap"><div class="split top wide">
    <div>${sh('Notice Board', 'Notices & announcements', '', moreLink('#/notice', 'All notices'))}${noticeTable(notices.length ? notices : D.news.slice(0, 4))}</div>
    <div>${sh('News & Events', 'Latest from campus', '', moreLink('#/news', 'All news'))}
      <div>${news.slice(0, 4).map(n => `<a class="news-i" href="${e(n.u)}" target="_blank" rel="noopener">${first(n.img) ? `<img src="${e(small(n.img))}" alt="" loading="lazy">` : '<span></span>'}<div><span class="meta">${e(fdate(n))}</span><h3>${t(n.t)}</h3></div></a>`).join('')}</div></div>
  </div></div></section>

  <section class="sec alt hillbg" style="--hill:url('${new URL('assets/images/backgrounds/hills.jpg', document.baseURI).href}')"><div class="wrap">
    <div class="split">
      <div><span class="k">${e(D.about.kick)}</span><h2>${e(D.about.title)}</h2>${D.about.text.map(p => `<p class="muted">${e(p)}</p>`).join('')}
        <p class="muted">The college is governed by its Governing Body, regulated by the Bangladesh Medical & Dental Council (BM&DC) and affiliated with the Bangladesh University of Professionals (BUP).</p>
        <p style="margin-top:24px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-n" href="#/about">About AMCC</a><a class="btn btn-o" href="#/ideology">Vision & mission</a></p></div>
      <figure class="campus-img" style="margin:0"><img src="${e((D.campus[1] || D.campus[0]).img)}" alt="${e((D.campus[1] || D.campus[0]).cap)}"></figure>
    </div>
    <div style="margin-top:56px">${statsBlock()}</div>
  </div></section>

  <section class="sec"><div class="wrap">${sh('Leadership', 'Messages from the leadership', '', moreLink('#/governing-body', 'Governing body'))}
    <div class="grid g3">${['chairman', 'ceo', 'principal'].map(person).filter(Boolean).map(leaderCard).join('')}</div></div></section>

  <section class="sec alt"><div class="wrap">${sh('Academic Wing', 'MBBS programme', `A five-year MBBS course followed by a one-year internship, delivered across ${D.departments.length} departments under the BM&DC curriculum.`, moreLink('#/departments', 'All departments'))}
    ${journey ? phases(journey.items) : ''}
    <div class="dept-more" style="margin-top:32px">${deptList(D.departments)}<div class="dm-btn"><button type="button" class="btn btn-o" onclick="const w=this.closest('.dept-more');w.classList.toggle('open');this.textContent=w.classList.contains('open')?'Show less':'See all departments'">See all departments</button></div></div></div></section>

  <section class="sec"><div class="wrap">${sh('Admission', `MBBS admission ${a.session}`, '', moreLink('#/admission-process', 'Admission process'))}
    <div class="adm5">
      <div class="adm5-l">
        <p>Admission to the MBBS course at AMCC is through the joint admission test of Armed Forces Medical College and the Army Medical Colleges, conducted under the Bangladesh University of Professionals. Candidates apply online through Teletalk and are selected on merit in the admission test.</p>
        <h3>Entry requirements</h3>
        <ul>
          <li>SSC and HSC (or equivalent) in the science group, with a combined GPA of 8.50 or above</li>
          <li>GPA 3.50 or above in HSC Biology</li>
          <li>A 100-mark MCQ admission test; application fee ${e(a.fee)}, paid via Teletalk</li>
        </ul>
        <div class="adm5-b"><a class="btn btn-p" href="${e(a.apply)}" target="_blank" rel="noopener">Apply online ${ic('ext')}</a><a class="btn btn-o" href="#/notice-local">Admission circular</a></div>
      </div>
      <div class="adm5-r">
        <table class="adm5-t"><caption>Important dates, session ${e(a.session)}</caption>
          <tbody>${[['Online application opens', a.opens], ['Last date of application', a.closes], ['Admission test', a.test]].map(([l, d]) => `<tr><th scope="row">${l}</th><td>${e(fmtD(d))}</td></tr>`).join('')}</tbody></table>
        <p class="adm5-n">Dates as published in the official circular. Candidates should check the notice board for any change.</p>
        <ul class="adm5-ln">${[['prospectus', 'Prospectus'], ['fee-local', 'Fees for local students'], ['international', 'International students'], ['accreditation', 'Accreditation']].map(([k, l]) => `<li><a href="${href(k)}">${l}</a></li>`).join('')}</ul>
      </div>
    </div>
  </div></section>

  <section class="sec alt hillbg campbg" style="--hill:url('${new URL('assets/images/backgrounds/campus.jpg', document.baseURI).href}')"><div class="wrap">${sh('Facilities', 'Campus & facilities', 'A residential campus inside Chattogram Cantonment, with clinical training at CMH Chattogram.', moreLink('#/campus-life', 'Campus life'))}
    <div class="grid g3">${D.facilityCards.map(f => `<a class="box fcl" href="${href(f[5] || 'library')}">${ic(f[0])}<h3>${e(f[2])}</h3><p class="muted">${e(f[3])}</p><span class="go">Learn more</span></a>`).join('')}</div></div></section>

  <section class="sec"><div class="wrap"><div class="jr">
    <img src="${e(issue().cover)}" alt="JAMCC ${e(issue().vol)} cover" loading="lazy">
    <div>${sh('Research', 'Journal of Army Medical College, Chattogram', `${issue().vol} · ${issue().date} · ISSN ${issue().issn}`)}
      <ul class="list">${articles().slice(0, 5).map(x => `<li><b style="color:var(--navy);font-weight:600">${e(x.title)}</b><div class="meta">${e(x.kind)} · ${e(x.authors || '')}</div></li>`).join('')}</ul>
      <p style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-n" href="#/journal">View current issue</a><a class="btn btn-o" href="#/e-library">E-library</a></p></div>
  </div></div></section>

  <section class="sec alt"><div class="wrap">${sh('Gallery', 'Life at AMCC', '', moreLink('#/gallery', 'Full gallery'))}
    ${gallery(D.gallery)}<div style="margin-top:40px">${videoGrid(D.videos)}</div></div></section>

  <section class="sec tight"><div class="wrap">${sh('', 'Important links')}
    <div class="partners">${D.links.map(l => `<a href="${e(l[1])}" target="_blank" rel="noopener"><img src="${e(l[2])}" alt="" loading="lazy">${e(l[0])}</a>`).join('')}</div></div></section>`;
}

function sideFor(slug) {
  const m = D.menu.find(x => x.c && x.c.includes(slug));
  if (!m) return '';
  return `<aside class="side" aria-label="${e(m.t)}"><h4>${e(m.t)}</h4>${m.c.map(s => `<a href="${href(s)}"${s === slug ? ' class="on" aria-current="page"' : ''}>${e(P[s].title)}</a>`).join('')}</aside>`;
}
const groupName = g => (D.groups[g] || {}).n || '';

function inner(slug) {
  const p = P[slug];
  const body = p.segments.map(g => (SEG[g.type] ? SEG[g.type](g, p) : '')).join('');
  return `<section class="phead" style="--bg:url('${e(absu(D.campus[0].img))}')"><div class="wrap">
      <nav class="crumb" aria-label="Breadcrumb"><a href="#/">Home</a> / ${e(groupName(p.group))} / ${e(p.title)}</nav>
      <h1>${e(p.title)}</h1>${p.bn ? `<div class="bn">${e(p.bn)}</div>` : ''}${p.lead ? `<p>${e(p.lead.replace(/^Tap any notice to open it\.?/, ''))}</p>` : ''}
    </div></section>
    <div class="wrap page">${sideFor(slug)}<div class="content">${body}</div></div>`;
}

function staff(id) {
  const p = person(id);
  if (!p) return notFound();
  const pubs = (p.pubs || []).map(x => D.journals.find(j => j.id === x)).filter(Boolean);
  return `<section class="phead" style="--bg:url('${e(absu(D.campus[0].img))}')"><div class="wrap"><nav class="crumb"><a href="#/">Home</a> / <a href="#/faculty">Faculty & Staff</a> / ${e(p.name)}</nav>
    <h1>${e(pname(p))}</h1><p>${e(p.post || '')}</p></div></section>
    <div class="wrap page" style="grid-template-columns:280px 1fr">
      <div><div class="pphoto">${avatar({ ...p, photo: first(p.photo) })}</div>
        ${p.message ? `<p style="margin-top:16px"><a class="btn btn-n" href="${href(p.message)}">Read message</a></p>` : ''}</div>
      <div class="content">
        <section><h2>Profile</h2><dl class="dl"><dt>Name</dt><dd>${e(pname(p))}</dd><dt>Position</dt><dd>${e(p.post || '—')}</dd>${p.post2 ? `<dt>Appointment</dt><dd>${e(p.post2)}</dd>` : ''}${p.quals ? `<dt>Qualifications</dt><dd>${e(p.quals)}</dd>` : ''}${p.dept ? `<dt>Department</dt><dd><a href="${href(p.dept)}">${e(deptTitle(p.dept))}</a></dd>` : ''}</dl>
          ${p.about ? `<p>${e(p.about)}</p>` : ''}</section>
        ${p.highlights && p.highlights.length ? `<section><h2>Roles & highlights</h2><ul class="ticks">${p.highlights.map(h => `<li>${e(h)}</li>`).join('')}</ul></section>` : ''}
        ${pubs.length ? `<section><h2>Publications in JAMCC</h2><ul class="list">${pubs.map(j => `<li><b style="color:var(--navy);font-weight:600">${e(j.title)}</b><div class="meta">${e(j.vol || j.kind || '')} ${e(j.date || '')}</div></li>`).join('')}</ul></section>` : ''}
      </div></div>`;
}

const notFound = () => `<section class="phead" style="--bg:url('${e(absu(D.campus[0].img))}')"><div class="wrap"><h1>Page not found</h1><p>The page you are looking for does not exist.</p></div></section><div class="wrap page" style="display:block"><a class="btn btn-n" href="#/">Back to home</a></div>`;
