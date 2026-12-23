/* AMCC — Hash router. */
'use strict';

/* ---------- router ---------- */
app.innerHTML = header() + '<main id="main"></main>' + footer();
const main = document.getElementById('main'), nav = document.getElementById('nav'), mt = document.getElementById('menuT');

function route() {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, '')).replace(/\/$/, '');
  let html, group = 'home', title = '';
  if (!h || h === 'home') html = home();
  else if (h.startsWith('staff/')) { html = staff(h.slice(6)); group = 'academic'; const p = person(h.slice(6)); title = p ? pname(p) : ''; }
  else if (P[h]) { html = inner(h); group = P[h].group; title = P[h].title; }
  else html = notFound();
  main.innerHTML = html;
  document.title = (title ? title + ' | ' : '') + 'Army Medical College Chattogram';
  nav.querySelectorAll('[data-g]').forEach(li => li.classList.toggle('on', li.dataset.g === group));
  main.querySelectorAll('table.tbl').forEach(tb => { const L = [...tb.querySelectorAll('thead th')].map(th => th.textContent.trim());
    if (L.length) tb.querySelectorAll('tbody tr').forEach(tr => [...tr.children].forEach((td, i) => { if (L[i] && i > 0 && !/^(Title|Article|Requirements)$/.test(L[i])) td.dataset.label = L[i]; })); });
  const on = main.querySelector('.side a.on');
  if (on) requestAnimationFrame(() => { // centre the active tab in the horizontal sub-nav (mobile) without moving the page
    let box = on.parentElement; while (box && box !== main && box.scrollWidth <= box.clientWidth + 4) box = box.parentElement;
    if (box && box !== main) box.scrollLeft += on.getBoundingClientRect().left - box.getBoundingClientRect().left - (box.clientWidth - on.offsetWidth) / 2;
  });
  closeNav();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();
