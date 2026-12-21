const G = (s) => document.querySelector(s);
const list = G('#plist'), pv = G('#pv'), empty = G('#pvEmpty'), panel = G('#panel');
let idx = 0, tab = 'overview';
const li = (items) => '<ul class="pj-points">' + items.map((x) => `<li>${escHtml(x)}</li>`).join('') + '</ul>';
function paintList() {
  const q = G('#pq').value.trim().toLowerCase();
  list.innerHTML = PROJECTS.map((p, i) => ({ p, i })).filter(({ p }) => !q || (p.title + ' ' + p.tech.join(' ')).toLowerCase().includes(q))
    .map(({ p, i }) => `<li class="${i === idx ? 'on' : ''}"><button type="button" data-i="${i}"><span class="pj-n">${i === idx ? '<i class="fa-solid fa-play"></i>' : i + 1}</span><span>${escHtml(p.title)}<small>Video · Project ${i + 1}</small></span></button></li>`).join('')
    || '<li class="pj-none">No project found.</li>';
}
function paintPanel() {
  const p = PROJECTS[idx];
  if (tab === 'live' && !safeUrl(p.live)) { tab = 'overview'; document.querySelectorAll('#tabs button').forEach((x) => x.classList.toggle('on', x.dataset.t === 'overview')); }
  const live = safeUrl(p.live);
  const html = {
    overview: `<p class="pj-lead">${escHtml(p.summary)}</p><div class="pj-meta"><span class="tag">${escHtml(p.tag)}</span><span class="tag alt">${escHtml(p.status)}</span></div>
      <h3>What I learned</h3>${li(p.learned)}<div class="pj-actions">${live ? `<a class="btn btn-primary sm" href="${escHtml(live)}" target="_blank" rel="noopener noreferrer">Open Live Site <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}<a href="#" data-link="linkedin" class="btn btn-outline sm"><img src="assets/icons/linkedin.svg" alt=""> View on LinkedIn</a></div>`,
    tech: `<h3>Technologies used</h3><div class="pj-chips">${p.tech.map((t) => `<span>${escHtml(t)}</span>`).join('')}</div>`,
    features: `<h3>Main features</h3>${li(p.features)}`,
    live: live ? `<div class="pj-live"><iframe src="${escHtml(live)}" title="${escHtml(p.title)} live preview" loading="lazy" referrerpolicy="no-referrer" sandbox="allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe></div><p class="pj-note">Preview not loading? <a href="${escHtml(live)}" target="_blank" rel="noopener noreferrer">Open the live site in a new tab</a>.</p>` : '',
    challenges: `<h3>Difficulties we faced</h3>${li(p.challenges)}<h3>How it helped me</h3>${li(p.learned)}`,
  }[tab];
  const lt = document.querySelector('#tabs [data-t="live"]'); if (lt) lt.hidden = !safeUrl(p.live);
  panel.innerHTML = html; panel.style.animation = 'none'; panel.offsetHeight; panel.style.animation = '';
  if (window.applySiteLinks) applySiteLinks();
}
function select(i, push = true) {
  idx = (i + PROJECTS.length) % PROJECTS.length;
  const p = PROJECTS[idx];
  G('#pTitle').textContent = p.title;
  G('#crumb').textContent = `My Projects  ›  Project ${idx + 1} of ${PROJECTS.length}`;
  G('#pvFile').textContent = '';
  empty.classList.remove('show'); pv.src = p.video; pv.load();
  if (push) history.replaceState(null, '', '#' + p.id);
  document.title = p.title + ' | .YASHA';
  paintList(); paintPanel();
}
pv.addEventListener('error', () => empty.classList.add('show'));
pv.addEventListener('loadedmetadata', () => empty.classList.remove('show'));
list.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) select(+b.dataset.i); });
G('#tabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; tab = b.dataset.t; document.querySelectorAll('#tabs button').forEach((x) => x.classList.toggle('on', x === b)); paintPanel(); });
G('#pPrev').addEventListener('click', () => select(idx - 1));
G('#pNext').addEventListener('click', () => select(idx + 1));
G('#pq').addEventListener('input', paintList);
G('#hideSide').addEventListener('click', () => { const s = G('#shell').classList.toggle('hide'); G('#hideSide').innerHTML = s ? '' : '<i class="fa-solid fa-bars-staggered"></i> Hide menu'; });
const fromHash = () => { const k = PROJECTS.findIndex((p) => '#' + p.id === location.hash); select(k >= 0 ? k : idx, false); };
addEventListener('hashchange', fromHash); fromHash();
