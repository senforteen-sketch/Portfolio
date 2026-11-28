// 1. Typing words
const words = ["websites.", "apps.", "cool things.", "friendly designs.", "fast websites."];
let w = 0, c = 0, del = false;
const typed = document.getElementById("typed");
function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (!del && c < word.length) c++;
  else if (!del) { del = true; return setTimeout(type, 1200); }
  else if (c > 0) c--;
  else { del = false; w = (w + 1) % words.length; }
  setTimeout(type, del ? 60 : 110);
}
type();

// 2. Menu button (phone)
const menu = document.getElementById("menu");
document.getElementById("menuBtn").onclick = () => menu.classList.toggle("open");
menu.querySelectorAll("a").forEach(a => a.onclick = () => menu.classList.remove("open"));

// 3. Dark / light theme (remembered)
const themeBtn = document.getElementById("themeBtn");
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  themeBtn.textContent = t === "dark" ? "☀️" : "🌙";
  try { localStorage.setItem("theme", t); } catch (e) {}
}
let saved = "light";
try { saved = localStorage.getItem("theme") || "light"; } catch (e) {}
setTheme(saved);
themeBtn.onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");

// 4. Skill bars and number counters start when seen
const seen = new IntersectionObserver(items => {
  items.forEach(i => {
    if (!i.isIntersecting) return;
    const el = i.target;
    if (el.dataset.w) el.style.width = el.dataset.w + "%";
    if (el.dataset.count) {
      const end = +el.dataset.count; let n = 0;
      const t = setInterval(() => { el.textContent = ++n; if (n >= end) clearInterval(t); }, 60);
    }
    seen.unobserve(el);
  });
}, { threshold: .5 });
document.querySelectorAll("[data-w],[data-count]").forEach(e => seen.observe(e));

// 5. Build project cards from data.js, then filter buttons
const box = document.getElementById("cards");
PROJECTS.forEach(p => {
  const a = document.createElement("article");
  a.className = "card"; a.dataset.c = p.type;
  a.innerHTML = `<img class="thumb" src="${p.img}" alt=""><h3>${p.title}</h3><p>${p.text}</p>`;
  box.appendChild(a);
});
const chips = document.querySelectorAll(".chip");
chips.forEach(chip => chip.onclick = () => {
  chips.forEach(x => x.classList.remove("active"));
  chip.classList.add("active");
  document.querySelectorAll(".card").forEach(card => {
    card.classList.toggle("hide", chip.dataset.f !== "all" && card.dataset.c !== chip.dataset.f);
  });
});

// 6. Contact form check
document.getElementById("form").onsubmit = e => {
  e.preventDefault();
  const note = document.getElementById("note");
  const fields = ["name", "email", "msg"].map(id => document.getElementById(id));
  let ok = true;
  fields.forEach(f => {
    const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle("bad", bad);
    if (bad) ok = false;
  });
  note.className = ok ? "ok" : "err";
  if (!ok) {
    note.textContent = "Please fill in every box the right way.";
    return;
  }
  const [name, email, message] = fields.map(f => f.value.trim());
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  note.textContent = "Your email app should open with the message ready. Send it there to deliver.";
  window.location.href = `mailto:manggagafranzen4@gmail.com?subject=${subject}&body=${body}`;
};

// 7. Back to top button + year
const topBtn = document.getElementById("topBtn");
window.onscroll = () => topBtn.classList.toggle("show", scrollY > 400);
topBtn.onclick = () => scrollTo({ top: 0 });
document.getElementById("year").textContent = new Date().getFullYear();
