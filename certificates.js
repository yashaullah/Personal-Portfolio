const Q = (s) => document.querySelector(s);
const grid = Q("#grid"),
  empty = Q("#empty"),
  lb = Q("#lb");
let topic = "All",
  shown = [],
  cur = 0,
  lastFocus = null;
const imgSrc = (c) => BASE + encodeURIComponent(c.file) + ".png";

// stats + filter chips
const count = (k, v) => CERTS.filter((c) => c[k] === v).length;
Q("#stats").innerHTML = [
  ["fa-award", CERTS.length, "Certificates"],
  ["fa-brands fa-google", count("issuer", "Google"), "From Google"],
  ["fa-solid fa-pen-ruler", count("issuer", "Adobe"), "From Adobe"],
  ["fa-solid fa-graduation-cap", "Coursera", "Platform"],
]
  .map(
    ([i, n, l]) =>
      `<div class="stat"><span class="ico"><i class="${i.includes(" ") ? i : "fa-solid " + i}"></i></span><div><b>${n}</b><small>${l}</small></div></div>`,
  )
  .join("");
const topics = ["All", ...new Set(CERTS.map((c) => c.topic))];
Q("#chips").innerHTML = topics
  .map(
    (t) =>
      `<button type="button" class="chip${t === "All" ? " on" : ""}" data-t="${escHtml(t)}">${escHtml(t)}</button>`,
  )
  .join("");
Q("#chips").addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  topic = b.dataset.t;
  document
    .querySelectorAll(".chip")
    .forEach((x) => x.classList.toggle("on", x === b));
  render();
  const hh = location.hash.match(/^#c(\d+)$/);
  if (hh && CERTS[+hh[1]]) openLb(+hh[1]);
});
Q("#q").addEventListener("input", render);

function render() {
  const q = Q("#q").value.trim().toLowerCase();
  shown = CERTS.filter(
    (c) =>
      (topic === "All" || c.topic === topic) &&
      (!q ||
        [c.title, c.issuer, c.topic, c.platform, ...c.skills]
          .join(" ")
          .toLowerCase()
          .includes(q)),
  );
  grid.innerHTML = shown
    .map(
      (c, i) => `
    <article class="cert-card" tabindex="0" data-i="${i}" aria-label="${escHtml(c.title)}">
      <div class="cert-thumb">
        <div class="ph"><b>${escHtml(c.issuer)}</b><span>Certificate</span></div>
        <img loading="lazy" data-rm src="${escHtml(imgSrc(c))}" alt="${escHtml(c.title)} certificate">
        <span class="cert-overlay"><b>${escHtml(c.issuer)}</b><small>Certificate</small></span>
        <span class="view"><i class="fa-solid fa-magnifying-glass-plus"></i> View details</span>
      </div>
      <div class="cert-body"><h3>${escHtml(c.title)}</h3>
        <p class="cs-desc">${escHtml(c.blurb || c.desc)}</p>
        <div class="meta"><span class="tag">${escHtml(c.issuer)}</span><span class="tag alt">${escHtml(c.topic)}</span></div></div>
    </article>`,
    )
    .join("");
  empty.hidden = shown.length > 0;
}
grid.addEventListener("click", (e) => {
  const c = e.target.closest(".cert-card");
  if (c) openLb(+c.dataset.i, c);
});
grid.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const c = e.target.closest(".cert-card");
    if (c) {
      e.preventDefault();
      openLb(+c.dataset.i, c);
    }
  }
});

function fill(i) {
  cur = (i + shown.length) % shown.length;
  const c = shown[cur];
  Q("#lbTag").textContent = c.topic;
  Q("#lbTitle").textContent = c.title;
  Q("#lbBy").innerHTML = `Issued by <b>${escHtml(c.issuer)}</b> on <b>${escHtml(c.platform)}</b>`;
  Q("#lbDesc").textContent = c.desc;
  Q("#lbSkills").innerHTML = c.skills.map((s) => `<li>${escHtml(s)}</li>`).join("");
  Q("#lbPh").innerHTML = `<b>${escHtml(c.issuer)}</b><span>Certificate</span>`;
  const im = Q("#lbImg");
  im.style.display = "";
  im.onerror = () => {
    im.style.display = "none";
  };
  im.src = imgSrc(c);
  im.alt = c.title + " certificate";
}
function openLb(i, from) {
  lastFocus = from || document.activeElement;
  fill(i);
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  Q("#lbClose").focus();
}
function closeLb() {
  lb.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
Q("#lbClose").addEventListener("click", closeLb);
lb.addEventListener("click", (e) => {
  if (e.target === lb) closeLb();
});
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
});
render();
const hh = location.hash.match(/^#c(\d+)$/);
if (hh && CERTS[+hh[1]]) openLb(+hh[1]);
