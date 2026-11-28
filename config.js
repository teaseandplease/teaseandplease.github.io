// Dirección del servidor. En este PC es "/api"; al publicar, pega aquí la URL /exec de Google Apps Script.
const API_URL = "/api";

async function api(data) {
  const res = await fetch(API_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) });
  return res.json();
}

// Muestra los métodos de pago que puso el owner (enlace https o texto)
function payList(box, methods) {
  box.textContent = "";
  for (const m of methods) {
    const isLink = /^https:\/\//i.test(m.value);
    const el = document.createElement(isLink ? "a" : "div");
    el.className = isLink ? "btn hot" : "paytext";
    el.textContent = isLink ? m.label : `${m.label}: ${m.value}`;
    if (isLink) { el.href = m.value; el.target = "_blank"; el.rel = "noopener"; }
    box.append(el);
  }
}
