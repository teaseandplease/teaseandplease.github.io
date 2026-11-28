const $ = s => document.querySelector(s);
let token = sessionStorage.getItem("ownerToken") || "";
let loginEmail = "";
const ERRORS = {
  auth: "Wrong email or password.", code: "Wrong or expired code.", locked: "Too many wrong tries. Wait 15 minutes.",
  wait: "Wait a minute before asking for another code.", limit: "Too many codes today. Try tomorrow.",
  weak: "The password needs at least 10 characters.", session: "Your session ended. Sign in again.",
  forbidden: "You do not have access.", not_found: "That request no longer exists.", invalid: "Check the data."
};
const say = t => { $("#msg").textContent = t || ""; };
const show = id => ["login", "step2", "forgot", "panel"].forEach(x => { $("#" + x).hidden = x !== id; });

async function call(data) {
  say("…");
  try {
    const r = await api(data);
    say(r.ok ? "" : ERRORS[r.error] || "Something went wrong.");
    if (!r.ok && r.error === "session") logout();
    return r;
  } catch {
    say("Cannot reach the server.");
    return { ok: false };
  }
}

async function send(action, extra = {}) {
  // "refresh" pide la misma lista pero sin volver a pintar los campos de pago
  const r = await call({ action: action === "refresh" ? "list" : action, token, ...extra });
  if (!r.ok) {
    if (r.error === "forbidden") logout();
    return false;
  }
  say(r.publishError || r.notice);
  show("panel");
  render(r, action);
  return true;
}

function row(text, buttons) {
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text;
  li.append(span);
  for (const [label, cls, title, fn] of buttons) {
    const b = Object.assign(document.createElement("button"), { type: "button", className: cls, textContent: label, title });
    b.addEventListener("click", fn);
    li.append(b);
  }
  return li;
}

const planName = p => (p === "premium" ? "VIP Premium $14" : "VIP $4");
const day = s => new Date(s * 1000).toLocaleDateString();

function render(r, action) {
  $("#pending").replaceChildren(...r.pending.map(p => row(`${p.name} — ${planName(p.plan)} — ${p.email} — ${day(p.date)}`, [
    ["✔", "yes", "Approve", () => confirm(`Did you receive the payment from ${p.name}?`) && send("approve", { id: p.id })],
    ["✖", "no", "Reject", () => confirm(`Reject ${p.name}?`) && send("reject", { id: p.id })]
  ])));
  if (!r.pending.length) $("#pending").append(row("Nobody is waiting.", []));
  $("#active").replaceChildren(...r.active.map(a => row(`${a.name} — ${a.plan === "premium" ? "VIP Premium" : "VIP"} — until ${day(a.exp)}`, [
    ["Remove", "no", "Remove VIP", () => confirm(`Remove VIP from ${a.name}?`) && send("revoke", { name: a.name })]
  ])));
  if (!r.active.length) $("#active").append(row("No active VIPs.", []));
  $("#admin-only").hidden = r.role !== "admin";
  if (r.role === "admin") $("#owner-now").textContent = r.owner || "—";
  if (action !== "refresh" && action !== "approve" && action !== "reject") renderPay(r.pay);
}

function renderPay(pay) {
  const form = $("#payform");
  form.replaceChildren();
  const rows = Math.max(4, Math.min(8, pay.length + 1));
  for (let i = 0; i < rows; i++) {
    const m = pay[i] || { label: "", value: "" };
    const line = document.createElement("div");
    line.className = "payrow";
    line.append(
      Object.assign(document.createElement("input"), { placeholder: ["PayPal", "Patreon", "Cash App", "Other"][i] || "Other", value: m.label, ariaLabel: "Method name" }),
      Object.assign(document.createElement("input"), { placeholder: "https://… or your handle", value: m.value, ariaLabel: "Link or handle" }));
    form.append(line);
  }
  form.append(Object.assign(document.createElement("button"), { className: "btn hot", textContent: "Save payment methods" }));
}

function logout() {
  if (token) api({ action: "logout", token }).catch(() => {});
  token = "";
  sessionStorage.removeItem("ownerToken");
  show("login");
}

$("#login").addEventListener("submit", async e => {
  e.preventDefault();
  loginEmail = $("#email").value;
  const r = await call({ action: "login", email: loginEmail, password: $("#password").value });
  if (r.ok) { $("#password").value = ""; show("step2"); $("#code").focus(); }
});
$("#step2").addEventListener("submit", async e => {
  e.preventDefault();
  const r = await call({ action: "loginVerify", email: loginEmail, code: $("#code").value });
  $("#code").value = "";
  if (!r.ok) return;
  token = r.token;
  sessionStorage.setItem("ownerToken", token);
  send("list");
});
$("#forgot-open").addEventListener("click", () => { say(""); show("forgot"); });
$("#forgot-close").addEventListener("click", () => { say(""); show("login"); });
$("#f-send").addEventListener("click", async () => {
  const r = await call({ action: "forgot", email: $("#f-email").value });
  if (r.ok) say("If that email can use this panel, a code is on its way.");
});
$("#forgot").addEventListener("submit", async e => {
  e.preventDefault();
  const r = await call({ action: "setPassword", email: $("#f-email").value, code: $("#f-code").value, password: $("#f-pass").value });
  if (r.ok) { $("#f-code").value = $("#f-pass").value = ""; show("login"); say("Password saved. Sign in now."); }
});
$("#payform").addEventListener("submit", async e => {
  e.preventDefault();
  const pay = [...document.querySelectorAll(".payrow")].map(r => ({ label: r.children[0].value, value: r.children[1].value }));
  if (await send("setpay", { pay })) say("Payment methods saved.");
});
$("#publish").addEventListener("click", () => send("publish"));
$("#set-owner").addEventListener("click", () => confirm("Change the owner email? The old one loses access.") && send("setOwner", { owner: $("#new-owner").value }));
$("#invite").addEventListener("click", () => confirm("Send the invitation email to the owner?") && send("invite"));
$("#logout").addEventListener("click", () => { say(""); logout(); });
if (token) send("list");
setInterval(() => { if (token && !document.hidden && !$("#panel").hidden && !$("#panel").contains(document.activeElement)) send("refresh"); }, 60000);
