// Cuadros VIP: catálogo público numerado y editor del dueño. El número es el mismo que se ve dentro del mundo.
const FRAME_TOTAL = 50;
// 35-50: las 16 puertas de las taquillas del backstage (de izquierda a derecha mirándolas de frente)
const FRAME_AREAS = [[1, 13, "lobby"], [14, 17, "hall"], [18, 23, "stage"], [24, 29, "big"], [30, 31, "back"], [32, 33, "private"], [34, 34, "office"], [35, 50, "lockers"]];
const FRAME_T = (() => {
  const keys = "nav,title,lead,price,ask_price,free,taken,want,draft,all,only_free,lobby,hall,stage,big,back,private,office,lockers".split(",");
  const make = s => Object.fromEntries(s.split("|").map((v, i) => [keys[i], v]));
  return {
    en: make("VIP frames|VIP picture frames|Your picture on the walls of the club. Every frame in the world has a small neon number: pick yours here.|Price|ask the owner|Available|Taken|I want this one|Hi! I want VIP frame number|All|Only available|Lobby|Entrance hall|Stage|Big stage screens|Backstage|Private room 2|Boss office|Backstage lockers"),
    es: make("Cuadros VIP|Cuadros VIP|Tu imagen en las paredes del club. Cada cuadro del mundo tiene un numerito en neón: elige el tuyo aquí.|Precio|pregunta al dueño|Disponible|Ocupado|Quiero este|¡Hola! Quiero el cuadro VIP número|Todos|Solo disponibles|Lobby|Pasillo de entrada|Escenario|Cuadros grandes del escenario|Backstage|Sala privada 2|Oficina del jefe|Taquillas del backstage"),
    pt: make("Quadros VIP|Quadros VIP|A sua imagem nas paredes do clube. Cada quadro do mundo tem um número em néon: escolha o seu aqui.|Preço|pergunte ao dono|Disponível|Ocupado|Quero este|Olá! Quero o quadro VIP número|Todos|Só disponíveis|Lobby|Corredor de entrada|Palco|Quadros grandes do palco|Bastidores|Sala privada 2|Escritório do chefe|Armários dos bastidores"),
    fr: make("Cadres VIP|Cadres VIP|Votre image sur les murs du club. Chaque cadre du monde porte un petit numéro néon : choisissez le vôtre ici.|Prix|demandez au propriétaire|Disponible|Occupé|Je veux celui-ci|Bonjour ! Je veux le cadre VIP numéro|Tous|Disponibles seulement|Lobby|Couloir d'entrée|Scène|Grands cadres de la scène|Coulisses|Salle privée 2|Bureau du patron|Casiers des coulisses"),
    de: make("VIP-Rahmen|VIP-Bilderrahmen|Dein Bild an den Wänden des Clubs. Jeder Rahmen in der Welt hat eine kleine Neonnummer: Such dir hier deinen aus.|Preis|frag den Besitzer|Frei|Belegt|Diesen will ich|Hallo! Ich möchte den VIP-Rahmen Nummer|Alle|Nur freie|Lobby|Eingangsflur|Bühne|Große Bühnenrahmen|Backstage|Privatraum 2|Chefbüro|Backstage-Spinde"),
    ja: make("VIPフレーム|VIPフォトフレーム|クラブの壁にあなたの画像を。ワールド内の各フレームには小さなネオン番号があります。ここで選んでください。|料金|オーナーに確認|空き|使用中|これを希望|こんにちは！VIPフレームの番号は|すべて|空きのみ|ロビー|入口の廊下|ステージ|ステージの大型フレーム|バックステージ|個室2|ボスの部屋|バックステージのロッカー")
  };
})();
const frameEl = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const frameFile = n => String(n).padStart(2, "0") + ".jpg";
const frameArea = n => FRAME_AREAS.find(a => n >= a[0] && n <= a[1])[2];

// ---------- web pública ----------
function framesPublic(box) {
  let taken = new Map(), price = "", onlyFree = false;
  const lang = () => FRAME_T[document.documentElement.lang] || FRAME_T.en;
  const link = document.querySelector("#nav-frames");

  function draw() {
    const t = lang();
    if (link) link.textContent = t.nav;
    const filter = (value, label) => frameEl("button", { type: "button", className: onlyFree === value ? "on" : "", textContent: label, onclick: () => { onlyFree = value; draw(); } });
    const groups = FRAME_AREAS.map(([from, to, area]) => {
      const cards = [];
      for (let n = from; n <= to; n++) {
        const used = taken.has(n);
        if (onlyFree && used) continue;
        const img = frameEl("img", { loading: "lazy", alt: "#" + n, src: used ? `frames/${frameFile(n)}?v=${taken.get(n)}` : `img/frames/${frameFile(n)}` });
        img.onerror = () => { img.onerror = null; img.src = `img/frames/${frameFile(n)}`; };
        const card = frameEl("article", { className: "framecard" + (used ? " used" : "") },
          frameEl("b", { textContent: "#" + n }), img, frameEl("span", { textContent: used ? t.taken : t.free }));
        if (!used) card.append(frameEl("button", { type: "button", className: "btn gold", textContent: t.want, onclick: () => {
          window.chatDraft = `${t.draft} ${n}`;
          document.querySelector("#chat-open")?.click();
        } }));
        cards.push(card);
      }
      return cards.length ? frameEl("div", {}, frameEl("h3", { textContent: t[area] }), frameEl("div", { className: "framegrid" }, ...cards)) : "";
    });
    box.replaceChildren(frameEl("h2", { textContent: t.title }), frameEl("p", { className: "lead", textContent: t.lead }),
      frameEl("p", { className: "frameprice", textContent: `${t.price}: ${price || t.ask_price}` }),
      frameEl("div", { className: "paylangs framefilter" }, filter(false, t.all), filter(true, t.only_free)), ...groups);
  }

  async function load() {
    try {
      const text = await (await fetch("frames.txt?t=" + Math.floor(Date.now() / 60000))).text();
      if (text.startsWith("TFPFRAMES1")) {
        taken = new Map();
        for (const line of text.split("\n").slice(1)) {
          const [a, b] = line.trim().split("\t");
          if (a === "price") price = b || "";
          else if (+a >= 1 && +a <= FRAME_TOTAL) taken.set(+a, b);
        }
        draw();
      }
    } catch {}
  }
  new MutationObserver(draw).observe(document.documentElement, { attributeFilter: ["lang"] });
  draw();
  load();
}

// ---------- panel del dueño ----------
const FRAME_O = {
  en: { title: "VIP frames of the world", steps: "1. Find the number: it is the small neon number on the frame inside the world. 2. Open it here. 3. Paste the image link (or choose a file), write the buyer's name and press “Put on the wall”. The world updates within about 10 minutes.", price: "Price shown on the website", save: "Save price", link: "Image link (https://…)", file: "…or choose a file", who: "Buyer name (only you see it)", put: "Put on the wall", remove: "Remove image", free: "Free", used: "Taken", working: "Working…", done: "Done. It will show in the world within about 10 minutes.", gone: "Removed. The number is back.", need: "Paste a link or choose a file first.", e_link: "That link cannot be opened. It must start with https://", e_notimage: "That link or file is not an image.", e_net: "Could not do it. Try again or sign in again.", confirm: "Remove the image from frame", close: "Close" },
  es: { title: "Cuadros VIP del mundo", steps: "1. Mira el número: es el numerito en neón del cuadro dentro del mundo. 2. Ábrelo aquí. 3. Pega el enlace de la imagen (o elige un archivo), escribe el nombre del comprador y pulsa «Poner en la pared». El mundo se actualiza en unos 10 minutos.", price: "Precio que se muestra en la web", save: "Guardar precio", link: "Enlace de la imagen (https://…)", file: "…o elige un archivo", who: "Nombre del comprador (solo lo ves tú)", put: "Poner en la pared", remove: "Quitar imagen", free: "Libre", used: "Ocupado", working: "Un momento…", done: "Hecho. En el mundo se verá en unos 10 minutos.", gone: "Quitada. Vuelve a verse el número.", need: "Primero pega un enlace o elige un archivo.", e_link: "No se puede abrir ese enlace. Tiene que empezar por https://", e_notimage: "Ese enlace o archivo no es una imagen.", e_net: "No se pudo hacer. Prueba otra vez o vuelve a entrar.", confirm: "Quitar la imagen del cuadro", close: "Cerrar" }
};

// Reduce a 1024 px como máximo y convierte a JPEG (VRChat admite hasta 2048; así pesa poco en Quest)
async function frameShrink(blob) {
  const bitmap = await createImageBitmap(blob);
  let side = 1024;
  for (const quality of [0.9, 0.82, 0.72, 0.6, 0.5]) {
    const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
    const canvas = frameEl("canvas", { width: Math.max(1, Math.round(bitmap.width * scale)), height: Math.max(1, Math.round(bitmap.height * scale)) });
    const g = canvas.getContext("2d");
    g.fillStyle = "#000"; g.fillRect(0, 0, canvas.width, canvas.height);
    g.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const data = canvas.toDataURL("image/jpeg", quality).split(",")[1];
    if (data.length <= 880000) return data;
    side = Math.round(side * 0.85);
  }
  throw new Error("image");
}

function framesOwner(box, getToken) {
  let data = null, open = 0, lang = localStorage.getItem("payLang") || (navigator.language.startsWith("es") ? "es" : "en");
  const fresh = new Map();   // vista previa de lo recién puesto (la web tarda en actualizarse)

  const call = async body => { try { return await api({ ...body, token: getToken() }); } catch { return { ok: false, error: "net" }; } };

  function draw(message) {
    if (!data) { box.replaceChildren(); return; }
    const t = FRAME_O[lang];
    const used = new Map(data.frames.map(f => [f.n, f]));
    const note = frameEl("p", { className: "paynote", role: "status", textContent: message || data.publishError || "" });
    const langs = frameEl("div", { className: "paylangs" }, ...["en", "es"].map(code => frameEl("button", { type: "button", className: code === lang ? "on" : "", textContent: code === "en" ? "English" : "Español", onclick: () => { lang = code; localStorage.setItem("payLang", code); draw(); } })));
    const price = frameEl("input", { value: data.price, maxLength: 40, placeholder: "$10 / month", ariaLabel: t.price });
    const priceRow = frameEl("div", { className: "payrow" }, price, frameEl("button", { type: "button", className: "btn ghost", textContent: t.save, onclick: async () => {
      const r = await call({ action: "framePrice", price: price.value });
      if (r.ok) { data = r; draw(); } else note.textContent = t.e_net;
    } }));

    function editor(n) {
      const f = used.get(n);
      const link = frameEl("input", { type: "url", placeholder: t.link });
      const file = frameEl("input", { type: "file", accept: "image/*" });
      const who = frameEl("input", { placeholder: t.who, maxLength: 64, value: f ? f.who : "" });
      const put = frameEl("button", { type: "button", className: "btn hot", textContent: t.put });
      put.onclick = async () => {
        if (!file.files[0] && !link.value.trim()) { note.textContent = t.need; return; }
        put.disabled = true; note.textContent = t.working;
        try {
          let blob = file.files[0];
          if (!blob) {
            const got = await call({ action: "frameFetch", url: link.value.trim() });
            if (!got.ok) throw new Error(got.error);
            blob = new Blob([Uint8Array.from(atob(got.data), c => c.charCodeAt(0))], { type: got.type });
          }
          let image;
          try { image = await frameShrink(blob); } catch { throw new Error("notimage"); }
          const r = await call({ action: "frameSet", n, image, who: who.value });
          if (!r.ok) throw new Error(r.error);
          data = r; fresh.set(n, "data:image/jpeg;base64," + image); draw(t.done);
        } catch (e) {
          note.textContent = t["e_" + e.message] || t.e_net;
          put.disabled = false;
        }
      };
      const kids = [frameEl("h4", { textContent: `#${n} — ${FRAME_T[lang][frameArea(n)]}` }), link, frameEl("label", { className: "chatfile" }, frameEl("span", { textContent: t.file }), file), who, put];
      if (f) kids.push(frameEl("button", { type: "button", className: "no", textContent: t.remove, onclick: async () => {
        if (!confirm(`${t.confirm} ${n}?`)) return;
        const r = await call({ action: "frameClear", n });
        if (r.ok) { data = r; fresh.delete(n); draw(t.gone); } else note.textContent = t.e_net;
      } }));
      kids.push(frameEl("button", { type: "button", className: "link", textContent: t.close, onclick: () => { open = 0; draw(); } }));
      return frameEl("div", { className: "stack frameedit" }, ...kids);
    }

    const cards = [];
    for (let n = 1; n <= data.total; n++) {
      const f = used.get(n);
      const img = frameEl("img", { loading: "lazy", alt: "#" + n, src: fresh.get(n) || (f ? `frames/${frameFile(n)}?v=${f.v}` : `img/frames/${frameFile(n)}`) });
      img.onerror = () => { img.onerror = null; img.src = `img/frames/${frameFile(n)}`; };
      cards.push(frameEl("button", { type: "button", className: "framecard" + (f ? " used" : "") + (open === n ? " open" : ""), onclick: () => { open = n; draw(); box.querySelector(".frameedit")?.scrollIntoView({ block: "center" }); } },
        frameEl("b", { textContent: "#" + n }), img, frameEl("span", { textContent: f ? `${t.used}${f.who ? " — " + f.who : ""}` : t.free })));
      if (open === n) cards.push(editor(n));
    }
    box.replaceChildren(frameEl("h3", { textContent: t.title }), langs, frameEl("p", { className: "hint", textContent: t.steps }),
      frameEl("p", { className: "hint", textContent: t.price }), priceRow, note, frameEl("div", { className: "framegrid" }, ...cards));
  }

  async function load() {
    if (!getToken()) return;
    const r = await call({ action: "frameList" });
    if (r.ok) { data = r; if (!box.contains(document.activeElement)) draw(); }
  }
  return { load, clear: () => { data = null; open = 0; fresh.clear(); box.replaceChildren(); } };
}
