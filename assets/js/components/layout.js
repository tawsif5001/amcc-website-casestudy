/* AMCC — Site chrome: top bar, header, navigation, footer. */
'use strict';

/* ---------- chrome ---------- */
function header() {
  const items = D.menu.map(m => {
    if (!m.c) return `<li data-g="home"><a href="#/">${e(m.t)}</a></li>`;
    const cols = m.c.length > 8 ? ' cols' : '';
    return `<li data-g="${m.g}"><button type="button" aria-haspopup="true">${e(m.t)} ${ic('chev')}</button>
      <ul class="sub${cols}">${m.c.map(s => `<li><a href="${href(s)}">${e(P[s].title)}</a></li>`).join('')}</ul></li>`;
  }).join('');
  return `
  <div class="topbar"><div class="wrap">
    <div class="l">
      <a href="tel:${e(S.phone.replace(/\s/g, ''))}">${ic('phone')} ${e(S.phoneDisplay)}</a>
      <a href="mailto:${e(S.email)}">${ic('mail')} ${e(S.email)}</a>
      <span>${ic('clock')} ${e(S.hours.label)}</span>
    </div>
    <div class="r">
      <a href="#/notice">Notices</a><a href="#/result">Results</a><a href="#/career">Career</a>
      <a href="${e(S.facebook)}" target="_blank" rel="noopener" aria-label="Facebook">${ic('fb')}</a>
      <a href="${e(S.youtube)}" target="_blank" rel="noopener" aria-label="YouTube">${ic('yt')}</a>
    </div>
  </div></div>
  <header class="header"><div class="wrap">
    <a class="brand" href="#/"><img src="${e(S.logo)}" alt="AMCC logo"><span><b>Army Medical College Chattogram</b><small>${e(S.bn)}</small></span></a>
    <nav class="nav" id="nav" aria-label="Main"><ul>${items}</ul><div class="m-cta"><a class="btn btn-p" href="#/admission-process">Admission ${e(S.admission.session)}</a></div></nav>
    <a class="btn btn-p apply" href="#/admission-process">Admission ${e(S.admission.session)}</a>
    <button class="menu-t" id="menuT" aria-label="Open menu" aria-expanded="false">${ic('menu')}</button>
  </div></header>`;
}

function footer() {
  const col = g => D.menu.find(m => m.g === g).c;
  return `<footer class="footer">
    <div class="wrap">
      <div>
        <div class="fb"><img src="${e(S.logo)}" alt=""><div><b>Army Medical College Chattogram</b><span class="bn">${e(S.bn)}</span></div></div>
        <p>${e(S.address)}</p>
      </div>
      <div><h4>About</h4><ul>${[...col('about'), 'governing-body', 'accreditation'].map(s => `<li><a href="${href(s)}">${e(P[s].title)}</a></li>`).join('')}</ul></div>
      <div><h4>Students</h4><ul>${['admission-process', 'departments', 'library', 'journal', 'notice', 'result'].map(s => `<li><a href="${href(s)}">${e(P[s].title)}</a></li>`).join('')}</ul></div>
      <div><h4>Contact</h4><ul>
        <li><a href="tel:${e(S.phone.replace(/\s/g, ''))}">${e(S.phone)}</a></li>
        <li><a href="mailto:${e(S.email)}">${e(S.email)}</a></li>
        <li>${e(S.hours.label)}</li>
        <li><a href="${e(S.facebook)}" target="_blank" rel="noopener">Facebook</a> · <a href="${e(S.youtube)}" target="_blank" rel="noopener">YouTube</a></li>
        <li><a href="#/how-to-reach">How to reach us</a></li>
      </ul></div>
    </div>
    <div class="bot"><div class="wrap"><span>© ${new Date().getFullYear()} Army Medical College Chattogram. All rights reserved.</span><span>${e(S.motto)} · Established ${S.est}</span></div></div>
  </footer>`;
}
