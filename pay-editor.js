// Editor guiado de métodos de pago del panel (inglés / español). Guarda el mismo formato {label, value}.
const PAY_TEXT = {
  en: {
    intro: "Fill in only the ones you use. Leave the others empty. Then press the pink Save button at the bottom.",
    how: "How to get it, step by step", preview: "Buyers will see", test: "Test my link", empty: "Empty: buyers will not see it.",
    bad: "That does not look right. Type only your username, or paste your full link.",
    emailWarn: "Buyers will see this email address. A PayPal.Me link is safer.",
    other: "Another method", otherName: "Name (for example: Wise)", otherValue: "https link or your handle",
    add: "+ Add another method", save: "Save payment methods", fix: "Fix the fields marked in red first.", max: "You can save up to 8 methods.",
    unsaved: "You have changes that are not saved yet.", saved: "Payment methods saved.",
    after: "After saving, press “Test my link” and check that the page shows YOUR name.",
    PayPal: ["Open paypal.me and sign in with your PayPal account.", "Create your PayPal.Me link, or copy it if you already have one.", "It looks like paypal.me/YourName. Type only YourName in the box below."],
    "Ko-fi": ["Open ko-fi.com and create a free account, or sign in.", "Find your page address: ko-fi.com/YourName.", "Connect how you get paid inside Ko-fi, then type YourName below."],
    Patreon: ["Open patreon.com and create your creator page, or sign in.", "Find your page address: patreon.com/YourName.", "Set up payouts inside Patreon, then type YourName below."],
    "Cash App": ["Open the Cash App on your phone.", "Open your profile and find your $Cashtag.", "Type it below, with or without the $ sign."],
    Revolut: ["Open the Revolut app and tap your profile picture.", "Find your Revtag (it starts with @) or your revolut.me link.", "Type your Revtag below, with or without the @, or paste the full link."],
    you: "YourName"
  },
  es: {
    intro: "Rellena solo los que uses. Deja vacíos los demás. Al final pulsa el botón rosa de guardar.",
    how: "Cómo conseguirlo, paso a paso", preview: "El comprador verá", test: "Probar mi enlace", empty: "Vacío: el comprador no lo verá.",
    bad: "Eso no parece correcto. Escribe solo tu nombre de usuario o pega tu enlace completo.",
    emailWarn: "Los compradores verán este correo. Es más seguro un enlace PayPal.Me.",
    other: "Otro método", otherName: "Nombre (por ejemplo: Wise)", otherValue: "Enlace https o tu usuario",
    add: "+ Añadir otro método", save: "Guardar métodos de pago", fix: "Corrige primero las casillas en rojo.", max: "Puedes guardar hasta 8 métodos.",
    unsaved: "Tienes cambios sin guardar.", saved: "Métodos de pago guardados.",
    after: "Después de guardar, pulsa «Probar mi enlace» y comprueba que la página muestra TU nombre.",
    PayPal: ["Entra en paypal.me e inicia sesión con tu cuenta de PayPal.", "Crea tu enlace PayPal.Me, o cópialo si ya lo tienes.", "Es como paypal.me/TuNombre. Escribe solo TuNombre en la casilla de abajo."],
    "Ko-fi": ["Entra en ko-fi.com y crea una cuenta gratis, o inicia sesión.", "Mira la dirección de tu página: ko-fi.com/TuNombre.", "Conecta en Ko-fi cómo quieres cobrar y escribe TuNombre abajo."],
    Patreon: ["Entra en patreon.com y crea tu página de creador, o inicia sesión.", "Mira la dirección de tu página: patreon.com/TuNombre.", "Configura los cobros en Patreon y escribe TuNombre abajo."],
    "Cash App": ["Abre Cash App en tu móvil.", "Entra en tu perfil y busca tu $Cashtag.", "Escríbelo abajo, con o sin el signo $."],
    Revolut: ["Abre la app de Revolut y toca tu foto de perfil.", "Busca tu Revtag (empieza por @) o tu enlace revolut.me.", "Escribe tu Revtag abajo, con o sin la @, o pega el enlace completo."],
    you: "TuNombre"
  }
};

// Cada método acepta el nombre de usuario o el enlace completo y lo deja siempre como enlace https
const PAY_METHODS = [
  { label: "PayPal", base: "https://paypal.me/", strip: /^(https?:\/\/)?(www\.)?(paypal\.me\/|paypal\.com\/paypalme\/)/i, user: /^[A-Za-z0-9.\-_]{1,50}$/ },
  { label: "Ko-fi", base: "https://ko-fi.com/", strip: /^(https?:\/\/)?(www\.)?ko-fi\.com\//i, user: /^[A-Za-z0-9_\-]{1,50}$/ },
  { label: "Patreon", base: "https://patreon.com/", strip: /^(https?:\/\/)?(www\.)?patreon\.com\/(c\/)?/i, user: /^[A-Za-z0-9_\-]{1,64}$/ },
  { label: "Cash App", base: "https://cash.app/$", strip: /^((https?:\/\/)?(www\.)?cash\.app\/)?\$?/i, user: /^[A-Za-z0-9_\-]{1,30}$/ },
  { label: "Revolut", base: "https://revolut.me/", strip: /^(https?:\/\/)?(www\.)?revolut\.me\//i, user: /^[A-Za-z0-9_.\-]{2,32}$/ }
];

// Un enlace escrito sin https:// (revolut.me/nombre, wise.com/pay/...) se guarda como enlace https
function payLink(raw) {
  const text = raw.trim();
  if (/^http:\/\//i.test(text)) return "https://" + text.slice(7);
  if (!/^https:\/\//i.test(text) && /^(www\.)?[a-z0-9\-]+(\.[a-z0-9\-]+)*\.[a-z]{2,}\/\S*$/i.test(text)) return "https://" + text;
  return text;
}

// Devuelve "" (vacío), el valor limpio o null (mal escrito)
function payValue(method, raw) {
  const text = raw.trim();
  if (!text) return "";
  if (method.label === "PayPal" && /^[^\s@\/]+@[^\s@\/]+\.[a-z]{2,}$/i.test(text)) return text;
  const user = text.replace(method.strip, "").replace(/^@/, "").replace(/[\/?#].*$/, "");
  return method.user.test(user) ? method.base + user : null;
}

function renderPayEditor(form, pay, onSave) {
  let lang = localStorage.getItem("payLang") || (navigator.language.startsWith("es") ? "es" : "en");
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const known = PAY_METHODS.map(m => m.label.toLowerCase());
  const state = {
    main: PAY_METHODS.map(m => (pay.find(p => p.label.toLowerCase() === m.label.toLowerCase()) || { value: "" }).value),
    other: pay.filter(p => !known.includes(p.label.toLowerCase())).map(p => ({ ...p })),
    dirty: false
  };
  if (!state.other.length) state.other.push({ label: "", value: "" });

  function draw() {
    const t = PAY_TEXT[lang];
    const note = el("p", { className: "paynote", textContent: state.dirty ? t.unsaved : "" });
    const touch = () => { state.dirty = true; note.textContent = t.unsaved; };
    const langs = el("div", { className: "paylangs" }, ...["en", "es"].map(code => el("button", {
      type: "button", className: code === lang ? "on" : "", textContent: code === "en" ? "English" : "Español",
      onclick: () => { lang = code; localStorage.setItem("payLang", code); draw(); }
    })));

    const cards = PAY_METHODS.map((m, i) => {
      const input = el("input", { value: state.main[i], placeholder: t.you, ariaLabel: m.label, autocomplete: "off", spellcheck: false });
      const preview = el("p", { className: "paypreview" });
      const test = el("a", { className: "btn ghost", textContent: t.test, target: "_blank", rel: "noopener noreferrer" });
      const update = () => {
        const value = payValue(m, input.value), isLink = !!value && value.startsWith("https://");
        input.classList.toggle("bad", value === null);
        preview.textContent = value === null ? t.bad : value === "" ? t.empty : `${t.preview}: ${value}${isLink ? "" : " — " + t.emailWarn}`;
        test.hidden = !isLink;
        if (isLink) test.href = value; else test.removeAttribute("href");
      };
      input.addEventListener("input", () => { state.main[i] = input.value; touch(); update(); });
      update();
      const steps = el("details", { className: "paysteps" }, el("summary", { textContent: t.how }), el("ol", {}, ...t[m.label].map(s => el("li", { textContent: s }))));
      steps.open = !state.main[i] && i === 0;
      const base = m.base.replace("https://", "");
      return el("div", { className: "paycard" }, el("h4", { textContent: m.label }), steps,
        el("label", { className: "payfield" }, el("span", { textContent: base }), input), preview, test);
    });

    const others = state.other.map(o => el("div", { className: "payrow" },
      el("input", { value: o.label, placeholder: t.otherName, ariaLabel: t.otherName, maxLength: 40, oninput: e => { o.label = e.target.value; touch(); } }),
      el("input", { value: o.value, placeholder: t.otherValue, ariaLabel: t.otherValue, maxLength: 200, oninput: e => { o.value = e.target.value; touch(); } })));
    const add = el("button", { type: "button", className: "link", textContent: t.add, hidden: state.other.length >= 4,
      onclick: () => { state.other.push({ label: "", value: "" }); touch(); draw(); } });

    form.replaceChildren(langs, el("p", { className: "hint", textContent: t.intro }), ...cards,
      el("div", { className: "paycard" }, el("h4", { textContent: t.other }), ...others, add),
      note, el("button", { className: "btn hot", textContent: t.save }), el("p", { className: "hint", textContent: t.after }));

    form.onsubmit = async e => {
      e.preventDefault();
      const values = PAY_METHODS.map((m, i) => ({ label: m.label, value: payValue(m, state.main[i]) }));
      if (values.some(v => v.value === null)) { note.textContent = t.fix; return; }
      const list = values.concat(state.other.map(o => ({ label: o.label.trim(), value: payLink(o.value) }))).filter(p => p.label && p.value);
      if (list.length > 8) { note.textContent = t.max; return; }
      await onSave(list, t.saved);
    };
  }
  draw();
}
