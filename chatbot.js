const L = (s) => document.querySelector(s);
const log = L('#log');
const EMAIL = 'yashaullahsoomro2006@gmail.com', PHONE = '03133858504';
const ul = (a) => '<ul>' + a.map((x) => `<li>${x}</li>`).join('') + '</ul>'; // callers pass already-escaped or static HTML
const SKILLS = ['Java', 'C#', 'HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript (learning)', 'React.js (learning)', 'MySQL', 'SQL', 'MongoDB', 'Data Structures & Algorithms', 'OOP', 'DBMS', 'Git & GitHub', 'Figma'];
const proj = (id) => PROJECTS.find((p) => p.id === id);
const e = escHtml;
const projAns = (id) => { const p = proj(id); const live = safeUrl(p.live); return `<b>${e(p.title)}</b> (${e(p.tag)})<br>${e(p.summary)}<br><br><b>Technologies:</b> ${p.tech.map(e).join(', ')}<br><a href="projects.html#${e(p.id)}">Watch the project video and details</a>` + (live ? `<br><a href="${e(live)}" target="_blank" rel="noopener noreferrer">Open the live website</a>` : ''); };
const INTENTS = [
  { k: ['hi', 'hello', 'hey', 'salam', 'assalam', 'aoa', 'good morning', 'good evening'], w: 2, a: () => 'Hello! 👋 I’m Yashaullah’s assistant. Ask me about his education, skills, projects, certificates or how to contact him.' },
  { k: ['who', 'yourself', 'introduce', 'about you', 'about him', 'about yashaullah', 'your name', 'his name'], a: () => 'Yashaullah is a BS-IT student (Batch 2025) at Shaikh Ayaz University, Shikarpur. He enjoys building web and desktop applications and exploring AI-based solutions, and he is looking for opportunities in software development.' },
  { k: ['education', 'study', 'studying', 'degree', 'university', 'college', 'school', 'qualification', 'matric', 'intermediate', 'ssc', 'hsc', 'batch', 'bsit', 'bs-it', 'student'], a: () => '<b>Education</b>' + ul(['BS-IT, Shaikh Ayaz University, Shikarpur: currently studying (Batch 2025)', 'Intermediate (HSC), Pre-Medical, C&S Govt. Degree College, Shikarpur: 2024, 67.09%', 'Matriculation (SSC), Science, Govt. Higher Secondary School City, Shikarpur: 2022, 70.55%']) },
  { k: ['gpa', 'cgpa', 'grade', 'grades', 'result', 'marks', 'percentage', 'semester', 'score'], a: () => 'His GPA in the last declared semester (Semester III) is <b>3.08 / 4.00</b>. Intermediate was 67.09% and Matriculation was 70.55%.' },
  { k: ['skill', 'skills', 'technology', 'technologies', 'tools', 'language', 'languages', 'programming', 'tech stack', 'stack', 'good at'], a: () => '<b>Technical skills</b>' + ul(SKILLS.map(e)) },
  { k: ['project', 'projects', 'built', 'made', 'portfolio'], a: () => '<b>Projects</b>' + ul(PROJECTS.map((p) => `<a href="projects.html#${e(p.id)}">${e(p.title)}</a>: ${e(p.tag)}`)) + 'Ask about any of them for details.' },
  { k: ['pothole', 'yolo', 'road', 'detection'], w: 3, a: () => projAns('pothole-detection') },
  { k: ['yumzee', 'restaurant'], w: 3, a: () => projAns('yumzee') },
  { k: ['merge', 'sort', 'sorting', 'visualizer', 'algorithm'], w: 3, a: () => projAns('merge-sort') },
  { k: ['certificate', 'certificates', 'certification', 'certifications', 'course', 'courses', 'coursera', 'google', 'adobe'], a: () => `<b>Certificates (${CERTS.length})</b>` + ul(CERTS.map((c) => `${e(c.title)} (${e(c.issuer)})`)) + '<a href="certificates.html">Open the certificates gallery</a>' },
  { k: ['github', 'linkedin', 'instagram', 'social', 'socials', 'profile', 'profiles'], w: 3, a: () => `<b>Find Yashaullah online</b>${ul([`GitHub: <a href="${SITE.github}" target="_blank" rel="noopener noreferrer">${SITE.github.replace('https://', '')}</a>`, `LinkedIn: <a href="${SITE.linkedin}" target="_blank" rel="noopener noreferrer">${SITE.linkedin.replace('https://', '')}</a>`, `Instagram: <a href="${SITE.instagram}" target="_blank" rel="noopener noreferrer">${SITE.instagram.replace('https://', '')}</a>`, `Email: <a href="${SITE.gmailUrl}" target="_blank" rel="noopener noreferrer">${EMAIL}</a>`])}` },
  { k: ['contact', 'email', 'mail', 'phone', 'number', 'call', 'reach', 'whatsapp', 'connect'], a: () => `<b>Contact</b>${ul([`Email: <a href="${SITE.gmailUrl}" target="_blank" rel="noopener noreferrer">${EMAIL}</a>`, `Phone: <a href="tel:+923133858504">${PHONE}</a>`, 'Location: Shikarpur, Sindh, Pakistan'])}You can also use the contact form on the <a href="index.html#contact">home page</a>.` },
  { k: ['where', 'location', 'city', 'address', 'shikarpur', 'pakistan', 'sindh'], a: () => 'Yashaullah is based in Shikarpur, Sindh, Pakistan.' },
  { k: ['service', 'services', 'offer', 'hire', 'focus', 'areas', 'specialize', 'specialise', 'expertise', 'interests', 'do you do', 'what do you do', 'work on'], a: () => 'Yashaullah is a student, so this portfolio shows what he learns and builds. These are his <b>focus areas</b>:' + ul(['Web Interfaces: HTML, CSS, JavaScript and Figma (see <a href="projects.html#yumzee">Yumzee</a>)', 'AI & Computer Vision: YOLO and CNN (see <a href="projects.html#pothole-detection">Pothole Detection</a>)', 'Desktop Applications: C# and WinForms', 'Algorithms & Data Structures (see <a href="projects.html#merge-sort">Merge Sort Visualizer</a>)', 'Databases & Data Storage: SQL, MongoDB and Google Sheets']) },
  { k: ['job', 'opportunity', 'opportunities', 'available', 'availability', 'hiring', 'internship', 'freelance', 'looking'], a: () => `Yes! Yashaullah is open for new opportunities in software development. Please contact him at <a href="${SITE.gmailUrl}" target="_blank" rel="noopener noreferrer">${EMAIL}</a>.` },
  { k: ['cv', 'resume', 'download'], a: () => 'You can download his CV with the <b>Download CV</b> button at the top of the website.' },
  { k: ['age', 'birth', 'born', 'dob', 'father', 'family', 'cnic', 'roll', 'salary', 'married', 'religion', 'password'], w: 4, a: () => 'Sorry, I can’t share personal or private details. I can only talk about his education, skills, projects, certificates and contact information.' },
  { k: ['thanks', 'thank', 'shukria', 'great', 'nice', 'awesome'], w: 2, a: () => 'You’re welcome! Ask me anything else about Yashaullah. 😊' },
  { k: ['bye', 'goodbye', 'allah hafiz', 'see you'], w: 2, a: () => 'Goodbye! Thanks for visiting the portfolio. 👋' },
];
const norm = (s) => ' ' + s.toLowerCase().replace(/[^a-z0-9+#\- ]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
function reply(q) {
  const t = norm(q); let best = null, score = 0;
  INTENTS.forEach((it) => {
    let s = 0; it.k.forEach((k) => { if (t.includes(' ' + k + ' ')) s += (it.w || 1) * (k.includes(' ') ? 2 : 1); });
    if (s > score) { score = s; best = it; }
  });
  return best ? best.a() : 'I can only answer questions about Yashaullah. Try asking about his <b>education</b>, <b>skills</b>, <b>projects</b>, <b>certificates</b> or <b>contact</b> details.';
}
function add(html, who) { const d = document.createElement('div'); d.className = 'msg ' + who; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
function ask(q) {
  q = q.trim().slice(0, 300); if (!q) return;
  const clean = q.replace(/[&<>]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[m]));
  add(clean, 'me');
  const t = add('<span class="typing"><i></i><i></i><i></i></span>', 'bot');
  setTimeout(() => { t.innerHTML = reply(q); log.scrollTop = log.scrollHeight; }, 650);
}
const CHIPS = ['Education', 'Skills', 'Projects', 'Certificates', 'Contact', 'Focus Areas'];
L('#qchips').innerHTML = CHIPS.map((c) => `<button type="button" class="chip">${c}</button>`).join('');
L('#qchips').addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) ask(b.textContent); });
L('#chatForm').addEventListener('submit', (e) => { e.preventDefault(); const i = L('#chatIn'); ask(i.value); i.value = ''; });
function start() { log.innerHTML = ''; add('Hello! 👋 I’m Yashaullah’s assistant. Ask me anything about his <b>education</b>, <b>skills</b>, <b>projects</b>, <b>certificates</b> or <b>contact</b> details.', 'bot'); }
L('#chatClear').addEventListener('click', start);
start();
