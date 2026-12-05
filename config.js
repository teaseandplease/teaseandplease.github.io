// Dirección del servidor: en este PC el de pruebas; publicada, el de Google Apps Script.
const API_URL = ["localhost", "127.0.0.1"].includes(location.hostname)
  ? "/api"
  : "https://script.google.com/macros/s/AKfycbww5lhHLGMX3ZptAOmxJfCm6iL7FmSpOgfqtaC00-sfy4jHT2o9aQwX4emR9DPzKTH03g/exec";

async function api(data) {
  const res = await fetch(API_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) });
  return res.json();
}

// Muestra los métodos de pago que puso el owner (enlace https o texto)
function payList(box, methods) {
  box.textContent = "";
  for (const m of methods) {
    // un enlace guardado sin https:// (revolut.me/nombre) también sale como botón
    if (/^(www\.)?[a-z0-9\-]+(\.[a-z0-9\-]+)*\.[a-z]{2,}\/\S*$/i.test(m.value)) m.value = "https://" + m.value;
    const isLink = /^https:\/\//i.test(m.value);
    const el = document.createElement(isLink ? "a" : "div");
    el.className = isLink ? "btn hot" : "paytext";
    el.textContent = isLink ? m.label : `${m.label}: ${m.value}`;
    if (isLink) { el.href = m.value; el.target = "_blank"; el.rel = "noopener"; }
    box.append(el);
  }
}
