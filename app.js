const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const EN = {};
$$("[data-i]").forEach(e => EN[e.dataset.i] = e.innerHTML);
Object.assign(EN, T.enExtra);
for (const [code, extra] of Object.entries(T.more)) Object.assign(T[code], extra, T.account[code]);
let lang = "en";

function setLang(l) {
  lang = l === "en" || T[l] ? l : "en";
  const dict = lang === "en" ? EN : T[lang];
  $$("[data-i]").forEach(e => { e.innerHTML = dict[e.dataset.i] ?? EN[e.dataset.i]; });
  document.documentElement.lang = lang;
  $$("#langs button").forEach(b => b.classList.toggle("sel", b.dataset.lang === lang));
  try { localStorage.setItem("lang", lang); } catch {}
}
// Siempre empieza en inglés; solo cambia si el visitante lo eligió antes.
let saved = null;
try { saved = localStorage.getItem("lang"); } catch {}
setLang(saved || "en");

const globe = $("#globe"), menu = $("#langs");
const openMenu = open => { menu.hidden = !open; globe.setAttribute("aria-expanded", open); };
globe.addEventListener("click", e => { e.stopPropagation(); openMenu(menu.hidden); });
document.addEventListener("click", () => openMenu(false));
$$("#langs button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

const text = k => (lang === "en" ? EN : T[lang])[k] ?? EN[k];
let plan = "vip";
let account = null;
try { account = JSON.parse(localStorage.getItem("account")); } catch {}

// Pasos de la compra: correo -> código -> nombre de VRChat -> métodos de pago
function step(name) {
  $("#mailform").hidden = name !== "mail";
  $("#codeform").hidden = name !== "code";
  $("#regform").hidden = name !== "reg";
  $("#who").hidden = !account || name === "mail" || name === "code";
  if (account) $("#who-mail").textContent = account.email;
}
function signOut() {
  if (account) api({ action: "logout", token: account.token }).catch(() => {});
  account = null;
  localStorage.removeItem("account");
}
const failText = error => text({ code: "acc_badcode", wait: "acc_wait", limit: "acc_limit", taken: "acc_taken" }[error] || "reg_err");

async function submit(form, data, done) {
  const button = form.querySelector("button");
  button.disabled = true;
  $("#reg-msg").textContent = "…";
  try {
    const r = await api(data);
    if (r.ok) { $("#reg-msg").textContent = ""; done(r); }
    else if (r.error === "session") { signOut(); step("mail"); $("#reg-msg").textContent = text("acc_email"); }
    else $("#reg-msg").textContent = failText(r.error);
  } catch {
    $("#reg-msg").textContent = text("reg_err");
  }
  button.disabled = false;
}

$$(".buy").forEach(b => b.addEventListener("click", () => {
  plan = b.dataset.key;
  $("#buy-plan").textContent = b.dataset.plan;
  $("#reg-msg").textContent = "";
  $("#pay").textContent = "";
  step(account ? "reg" : "mail");
  $("#buy").showModal();
}));
$("#mailform").addEventListener("submit", e => {
  e.preventDefault();
  submit(e.target, { action: "userCode", email: $("#mail").value }, () => step("code"));
});
$("#codeform").addEventListener("submit", e => {
  e.preventDefault();
  submit(e.target, { action: "userVerify", email: $("#mail").value, code: $("#mailcode").value }, r => {
    account = { token: r.token, email: r.email };
    localStorage.setItem("account", JSON.stringify(account));
    $("#mailcode").value = "";
    step("reg");
  });
});
$("#mail-back").addEventListener("click", () => { $("#reg-msg").textContent = ""; step("mail"); });
$("#signout").addEventListener("click", () => { signOut(); $("#pay").textContent = ""; $("#reg-msg").textContent = ""; step("mail"); });
$("#regform").addEventListener("submit", e => {
  e.preventDefault();
  submit(e.target, { action: "register", token: account && account.token, name: $("#vrname").value, plan }, r => {
    step("done");
    $("#reg-msg").textContent = text(r.pay.length ? "reg_ok" : "no_links");
    payList($("#pay"), r.pay);
  });
});

const zoom = $("#zoom");
$$(".grid img").forEach(img => img.addEventListener("click", () => {
  zoom.querySelector("img").src = img.src;
  zoom.querySelector("img").alt = img.alt;
  zoom.showModal();
}));
zoom.addEventListener("click", () => zoom.close());

const slides = $$(".slides img");
let current = 0;
setInterval(() => {
  slides[current].classList.remove("on");
  current = (current + 1) % slides.length;
  slides[current].classList.add("on");
}, 5000);

const seen = new IntersectionObserver(list => list.forEach(x => {
  if (x.isIntersecting) { x.target.classList.add("in"); seen.unobserve(x.target); }
}), { threshold: 0.1 });
$$(".reveal").forEach(e => seen.observe(e));

const canvas = $("#sparks"), ctx = canvas.getContext("2d");
let dots = [];
function size() {
  canvas.width = innerWidth; canvas.height = innerHeight;
  dots = Array.from({ length: Math.min(70, innerWidth / 18) }, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: Math.random() * 2 + 0.5, v: Math.random() * 0.4 + 0.1,
    c: ["#ff2e88", "#9b4dff", "#ff1f4b", "#3fd9ff"][Math.floor(Math.random() * 4)]
  }));
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const d of dots) {
    d.y -= d.v; if (d.y < -5) d.y = canvas.height + 5;
    ctx.fillStyle = d.c; ctx.shadowColor = d.c; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill();
  }
  requestAnimationFrame(draw);
}
addEventListener("resize", size);
size(); draw();
