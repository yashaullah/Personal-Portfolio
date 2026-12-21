const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- LINKS (edit them in config.js) ----------
const CFG = window.PORTFOLIO_CONFIG || {};
const SITE = {
  email: CFG.EMAIL || 'yashaullahsoomro2006@gmail.com',
  linkedin: safeUrl(CFG.LINKEDIN) || 'https://www.linkedin.com/',
  github: safeUrl(CFG.GITHUB) || 'https://github.com/',
  instagram: safeUrl(CFG.INSTAGRAM) || 'https://www.instagram.com/',
};
// Gmail "compose" page, already addressed to me
SITE.gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(SITE.email) + '&su=' + encodeURIComponent('Hello Yashaullah');
SITE.gmail = SITE.gmailUrl;
window.applySiteLinks = () => $$('[data-link]').forEach((a) => {
  const v = SITE[a.dataset.link];
  if (v && /^https?:/i.test(v)) { a.href = v; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
});
applySiteLinks();

// ---------- Mobile menu ----------
const menu = $('#menu'), burger = $('#burger');
if (menu && burger) {
  burger.addEventListener('click', () => menu.classList.toggle('open'));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => menu.classList.remove('open')));
}

// ---------- Highlight current section (home page) ----------
if (menu && $('#home')) {
  const links = $$('a[href^="#"]', menu);
  const secs = links.map((l) => $(l.getAttribute('href')));
  addEventListener('scroll', () => {
    const y = scrollY + 140;
    let cur = 0;
    secs.forEach((s, i) => { if (s && s.offsetTop <= y) cur = i; });
    links.forEach((l, i) => l.classList.toggle('active', i === cur));
  });
}

// ---------- Dark / Light mode with circular reveal ----------
const root = document.documentElement;
const toggle = $('#themeToggle');
function applyTheme(t) {
  if (t !== 'dark' && t !== 'light') t = 'light';
  root.setAttribute('data-theme', t);
  if (toggle) {
    toggle.setAttribute('aria-pressed', t === 'dark');
    toggle.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
  try { localStorage.setItem('theme', t); } catch (e) {}
}
if (toggle) {
  applyTheme(root.getAttribute('data-theme') || 'light');
  toggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    const r = toggle.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    if (reduceMotion) return applyTheme(next);
    const clip = [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`];
    if (document.startViewTransition) {
      document.startViewTransition(() => applyTheme(next)).ready.then(() =>
        root.animate({ clipPath: clip }, { duration: 800, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' }));
      return;
    }
    const cover = document.createElement('div');
    cover.className = 'reveal-circle';
    cover.style.background = next === 'dark' ? '#0e1118' : '#ffffff';
    document.body.appendChild(cover);
    const a = cover.animate({ clipPath: clip }, { duration: 600, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
    a.onfinish = () => { applyTheme(next); cover.animate({ opacity: [1, 0] }, { duration: 250 }).onfinish = () => cover.remove(); };
  });
}

// ---------- Typing animation ----------
function prep(el) {
  const chars = [];
  (function walk(n) {
    [...n.childNodes].forEach((c) => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(' '));
          const w = document.createElement('span');
          w.className = 'tw';
          [...part].forEach((ch) => { const s = document.createElement('span'); s.className = 'tc'; s.textContent = ch; w.appendChild(s); chars.push(s); });
          frag.appendChild(w);
        });
        c.replaceWith(frag);
      } else if (c.nodeType === 1) walk(c);
    });
  })(el);
  return chars;
}
async function typeChars(chars, speed, keepCaret) {
  let prev = null;
  for (const c of chars) {
    if (prev) prev.classList.remove('cur');
    c.classList.add('on', 'cur');
    prev = c;
    await sleep(speed);
  }
  if (prev) { if (keepCaret) setTimeout(() => prev.classList.remove('cur'), 2500); else { await sleep(180); prev.classList.remove('cur'); } }
}
(async function heroTyping() {
  const jobs = $$('[data-type]').map((el) => ({ chars: prep(el), speed: +el.dataset.type }));
  if (!jobs.length) return;
  if (reduceMotion) return jobs.forEach((j) => j.chars.forEach((c) => c.classList.add('on')));
  await sleep(500);
  for (let i = 0; i < jobs.length; i++) await typeChars(jobs[i].chars, jobs[i].speed, i === jobs.length - 1);
})();
$$('[data-view-type]').forEach((el) => {
  const chars = prep(el), speed = +el.dataset.viewType;
  if (reduceMotion || !('IntersectionObserver' in window)) return chars.forEach((c) => c.classList.add('on'));
  const io = new IntersectionObserver((en) => {
    if (en[0].isIntersecting) { io.disconnect(); typeChars(chars, speed, true); }
  }, { threshold: 0.35 });
  io.observe(el);
});

// ---------- Hero image: spotlight, pulse rings, orbit and 3D tilt ----------
const hero = $('.hero'), hv = $('.hero-visual');
if (hero && hv && !reduceMotion && matchMedia('(hover:hover)').matches) {
  hero.addEventListener('mousemove', (e) => {
    const r = hv.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    hv.classList.toggle('is-hover', inside);
    const hr = hero.getBoundingClientRect();
    hv.style.setProperty('--rx', (((e.clientX - hr.left) / hr.width - 0.5) * 2).toFixed(3));
    hv.style.setProperty('--ry', (((e.clientY - hr.top) / hr.height - 0.5) * 2).toFixed(3));
    if (inside) {
      hv.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
      hv.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
    }
  });
  hero.addEventListener('mouseleave', () => { hv.classList.remove('is-hover'); hv.style.setProperty('--rx', 0); hv.style.setProperty('--ry', 0); });
}

// ---------- Home page: certificate cards ----------
const cg = $('#certGrid');
if (cg && typeof CERTS !== 'undefined') {
  cg.innerHTML = CERTS.map((c, i) => `
    <a class="cs-card" href="certificates.html#c${i}">
      <div class="cs-img"><div class="ph"><b>${escHtml(c.issuer)}</b><span>Certificate</span></div>
        <img loading="lazy" data-rm src="${escHtml(BASE + encodeURIComponent(c.file))}.png" alt="${escHtml(c.title)} certificate"><span class="cs-overlay"><b>${escHtml(c.issuer)}</b><small>Certificate</small></span></div>
      <div class="cs-body"><h3>${escHtml(c.title)}</h3>
        <p class="cs-desc">${escHtml(c.blurb || c.desc)}</p>
        <div class="meta"><span class="tag">${escHtml(c.issuer)}</span><span class="tag alt">${escHtml(c.topic)}</span></div>
        <span class="cs-link">View Certificate <i class="fa-solid fa-arrow-right"></i></span></div>
    </a>`).join('');
}

// ---------- Card spotlight: a soft glow follows the mouse ----------
const GLOW = '.skill,.focus-tile:not(.ft-feature),.project,.cs-card,.tm-card,.list-card,.stat,.cert-card,.d-item,.f-col a';
document.addEventListener('mousemove', (e) => {
  const el = e.target.closest && e.target.closest(GLOW);
  if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
  el.style.setProperty('--my', (e.clientY - r.top) + 'px');
});

// ---------- Smooth reveal on scroll (GSAP) ----------
if (window.gsap && window.ScrollTrigger && !reduceMotion) {
  gsap.registerPlugin(ScrollTrigger);
  $$('.section, .contact').forEach((sec) => {
    const head = $$('.eyebrow, .title, .side, .center-head, .head-row .btn', sec);
    if (head.length) gsap.from(head, { y: 26, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06, clearProps: 'transform,opacity', scrollTrigger: { trigger: sec, start: 'top 85%', once: true } });
    const items = $$('.focus-tile,.skill,.project,.cs-card,.list-card,.tm-card,.d-item,.c-info li,.cert-card,.stat,.contact-form', sec);
    if (items.length) gsap.from(items, { y: 44, opacity: 0, duration: 0.75, ease: 'power3.out', stagger: 0.08, clearProps: 'transform,opacity', scrollTrigger: { trigger: items[0], start: 'top 88%', once: true } });
  });
}

// ---------- Forms: save every message to the Google Sheet ----------
const okMail = (v) => /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(v) && v.length <= 160;

// Optional Cloudflare Turnstile (bot check). Active only when TURNSTILE_SITEKEY is set in config.js.
const TS_KEY = CFG.TURNSTILE_SITEKEY || '';
const ts = { tokens: new WeakMap(), ids: new WeakMap(), script: null };
function loadTurnstile() {
  if (ts.script) return ts.script;
  ts.script = new Promise((resolve, reject) => {
    const el = document.createElement('script');
    el.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    el.async = true; el.onload = resolve; el.onerror = reject;
    document.head.appendChild(el);
  });
  return ts.script;
}
async function mountTurnstile(form) {
  if (!TS_KEY || ts.ids.has(form)) return;
  ts.ids.set(form, null);
  try {
    await loadTurnstile();
    const box = document.createElement('div');
    box.className = 'ts-box';
    form.appendChild(box);
    const id = window.turnstile.render(box, {
      sitekey: TS_KEY, appearance: 'interaction-only',
      callback: (t) => ts.tokens.set(form, t),
      'expired-callback': () => ts.tokens.delete(form),
      'error-callback': () => ts.tokens.delete(form),
    });
    ts.ids.set(form, id);
  } catch (e) { ts.ids.delete(form); }
}
// Load the check only when someone actually starts using a form (no third-party request on page load).
if (TS_KEY) $$('form.contact-form, form.mini-form').forEach((f) => f.addEventListener('focusin', () => mountTurnstile(f), { once: true }));

/* Returns: 'ok' | 'unconfirmed' | 'busy' | 'rejected' | 'error' | 'no-url' */
async function sendToSheet(data) {
  const url = safeUrl(CFG.SHEET_URL);
  if (!url) return 'no-url';
  // only the page address (no #hash or ?query) is stored
  const body = new URLSearchParams({ ...data, page: location.origin + location.pathname });
  if (!navigator.onLine) return 'error';
  try {
    const r = await fetch(url, { method: 'POST', body, credentials: 'omit', redirect: 'follow' });
    const j = await r.json();
    if (j && j.ok) return 'ok';
    return j && j.error === 'busy' ? 'busy' : 'rejected';
  } catch (e) {
    // The request may have arrived but the browser could not read the answer. Do NOT resend (would duplicate).
    return 'unconfirmed';
  }
}
function gmailCompose(subject, text) {
  window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`, '_blank', 'noopener');
}
function setNote(el, msg, state) { if (!el) return; el.textContent = msg; el.classList.toggle('ok', state === 'ok'); el.classList.toggle('bad', state === 'bad'); }
let lastSend = 0;
async function submitForm(form, data, note) {
  const hp = $('input[name="website"]', form);
  if (hp && hp.value) return;                                   // spam trap
  if (Date.now() - lastSend < 5000) return setNote(note, 'Please wait a few seconds before sending again.', 'bad');
  if (TS_KEY) {
    const tok = ts.tokens.get(form);
    if (!tok) { mountTurnstile(form); return setNote(note, 'Please wait a moment for the security check, then press send again.', 'bad'); }
    data.cf_token = tok;
  }
  const btn = $('button[type="submit"]', form), old = btn.innerHTML;
  btn.disabled = true; setNote(note, 'Sending…', '');
  const res = await sendToSheet(data);
  btn.disabled = false; btn.innerHTML = old;
  if (TS_KEY) {                                                  // tokens work once
    ts.tokens.delete(form);
    const id = ts.ids.get(form);
    if (id != null && window.turnstile) try { window.turnstile.reset(id); } catch (e) {}
  }
  if (res === 'ok') { lastSend = Date.now(); setNote(note, 'Thank you! Your message has been sent.', 'ok'); form.reset(); }
  else if (res === 'unconfirmed') { lastSend = Date.now(); setNote(note, 'Your message was submitted, but I could not confirm delivery. If you do not hear back, please email me directly.', 'ok'); form.reset(); }
  else if (res === 'busy') setNote(note, 'Too many messages right now. Please try again in a minute.', 'bad');
  else if (res === 'no-url') { setNote(note, 'The message service is not connected yet, so Gmail is opening instead.', 'bad'); gmailCompose('Portfolio message from ' + (data.name || data.email), `Name: ${data.name || '-'}\nEmail: ${data.email}\n\n${data.message}`); }
  else setNote(note, 'Sorry, your message could not be sent. Please try again or email me directly.', 'bad');
}
const form = $('#footForm');
if (form) form.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = $('#footEmail').value.trim(), note = $('#footNote');
  if (!okMail(v)) return setNote(note, 'Please enter a valid email address.', 'bad');
  submitForm(form, { source: 'Footer', name: '', email: v, message: 'Please contact me (sent from the footer box).' }, note);
});
const cf = $('#contactForm');
if (cf) cf.addEventListener('submit', (e) => {
  e.preventDefault();
  const n = $('#cName').value.trim(), m = $('#cEmail').value.trim(), msg = $('#cMsg').value.trim(), note = $('#formNote');
  if (!n || !okMail(m) || !msg) return setNote(note, 'Please fill in your name, a valid email and a message.', 'bad');
  submitForm(cf, { source: 'Get in Touch', name: n, email: m, message: msg }, note);
});
const yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();
