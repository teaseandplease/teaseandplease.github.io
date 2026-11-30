// Chat privado comprador <-> dueño. Sirve para la web (comprador) y para el panel (dueño).
// Todo el texto se pinta con textContent: nada de lo que escribe otra persona se interpreta como HTML.
const CHAT_T = (() => {
  const keys = "open,title,privacy,email,send_code,code,enter,name,message,attach,send,empty,you,owner,sent,close,e_code,e_wait,e_limit,e_image,e_invalid,e_full,e_net,new_reply".split(",");
  const make = s => Object.fromEntries(s.split("|").map((v, i) => [keys[i], v]));
  return {
    en: make("Message the owner|Private chat with the owner|Send a screenshot of your payment. Only the club owner and the site creator can read it. Cover card numbers, balances and anything you do not want to show.|Your email|Send me a code|Code|Enter|Your exact VRChat name|Write a message|Add a screenshot|Send|No messages yet.|You|Owner|Sent.|Close|Wrong or expired code.|Wait a minute before asking for another code.|You reached today's limit. Try tomorrow.|That image could not be used. Try another screenshot.|Write your VRChat name and a message or a screenshot.|The chat is full. Contact the owner in-world.|Cannot reach the server.|New reply"),
    es: make("Escribir al dueño|Chat privado con el dueño|Envía una captura de tu pago. Solo la ven el dueño del club y el creador de la web. Tapa números de tarjeta, saldos y todo lo que no quieras enseñar.|Tu correo|Enviarme un código|Código|Entrar|Tu nombre exacto de VRChat|Escribe un mensaje|Añadir captura|Enviar|Todavía no hay mensajes.|Tú|Dueño|Enviado.|Cerrar|Código incorrecto o caducado.|Espera un minuto antes de pedir otro código.|Has llegado al límite de hoy. Prueba mañana.|No se pudo usar esa imagen. Prueba otra captura.|Escribe tu nombre de VRChat y un mensaje o una captura.|El chat está lleno. Habla con el dueño en el mundo.|No se puede conectar con el servidor.|Respuesta nueva"),
    pt: make("Falar com o dono|Chat privado com o dono|Envie uma captura do seu pagamento. Só o dono do clube e o criador do site podem ver. Oculte números de cartão, saldos e o que não quiser mostrar.|Seu e-mail|Enviar código|Código|Entrar|Seu nome exato no VRChat|Escreva uma mensagem|Adicionar captura|Enviar|Ainda não há mensagens.|Você|Dono|Enviado.|Fechar|Código errado ou expirado.|Espere um minuto antes de pedir outro código.|Limite de hoje atingido. Tente amanhã.|Não foi possível usar essa imagem.|Escreva seu nome do VRChat e uma mensagem ou captura.|O chat está cheio. Fale com o dono no mundo.|Sem conexão com o servidor.|Nova resposta"),
    fr: make("Écrire au propriétaire|Chat privé avec le propriétaire|Envoyez une capture de votre paiement. Seuls le propriétaire du club et le créateur du site peuvent la voir. Masquez numéros de carte, soldes et tout ce que vous ne voulez pas montrer.|Votre e-mail|Envoyer un code|Code|Entrer|Votre nom VRChat exact|Écrivez un message|Ajouter une capture|Envoyer|Aucun message pour l'instant.|Vous|Propriétaire|Envoyé.|Fermer|Code faux ou expiré.|Attendez une minute avant de redemander un code.|Limite du jour atteinte. Réessayez demain.|Cette image ne peut pas être utilisée.|Écrivez votre nom VRChat et un message ou une capture.|Le chat est plein. Parlez au propriétaire dans le monde.|Serveur injoignable.|Nouvelle réponse"),
    de: make("Dem Besitzer schreiben|Privater Chat mit dem Besitzer|Sende einen Screenshot deiner Zahlung. Nur der Clubbesitzer und der Ersteller der Seite sehen ihn. Verdecke Kartennummern, Kontostände und alles, was du nicht zeigen willst.|Deine E-Mail|Code senden|Code|Weiter|Dein genauer VRChat-Name|Nachricht schreiben|Screenshot hinzufügen|Senden|Noch keine Nachrichten.|Du|Besitzer|Gesendet.|Schließen|Falscher oder abgelaufener Code.|Warte eine Minute vor dem nächsten Code.|Tageslimit erreicht. Versuch es morgen.|Dieses Bild kann nicht verwendet werden.|Gib deinen VRChat-Namen und eine Nachricht oder einen Screenshot an.|Der Chat ist voll. Sprich den Besitzer in der Welt an.|Server nicht erreichbar.|Neue Antwort"),
    ja: make("オーナーに連絡|オーナーとのプライベートチャット|支払いのスクリーンショットを送ってください。見られるのはクラブのオーナーとサイト制作者だけです。カード番号や残高など、見せたくない部分は隠してください。|メールアドレス|コードを送る|コード|入る|VRChatの正確な名前|メッセージを入力|画像を追加|送信|まだメッセージはありません。|あなた|オーナー|送信しました。|閉じる|コードが違うか期限切れです。|次のコードまで1分お待ちください。|本日の上限に達しました。|この画像は使えません。|VRChat名と、メッセージか画像を入力してください。|チャットが満杯です。ワールドでオーナーに聞いてください。|サーバーに接続できません。|新しい返信")
  };
})();

const chatEl = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

// Reduce la captura y la vuelve a codificar como JPEG (así tampoco viajan los metadatos del archivo)
async function chatShrink(file) {
  const bitmap = await createImageBitmap(file);
  let side = 1600;
  for (const quality of [0.85, 0.75, 0.65, 0.55, 0.45]) {
    const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
    const canvas = chatEl("canvas", { width: Math.round(bitmap.width * scale), height: Math.round(bitmap.height * scale) });
    const g = canvas.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0, 0, canvas.width, canvas.height);
    g.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const data = canvas.toDataURL("image/jpeg", quality).split(",")[1];
    if (data.length <= 880000) return data;
    side = Math.round(side * 0.8);
  }
  throw new Error("image");
}

const chatImages = new Map(); // imágenes ya descargadas en esta visita
function chatBubbles(list, messages, names, fetchImage) {
  list.replaceChildren(...messages.map(m => {
    const bubble = chatEl("div", { className: "bubble " + m.from },
      chatEl("small", { textContent: `${names[m.from]} · ${new Date(m.date * 1000).toLocaleString()}` }));
    if (m.text) bubble.append(chatEl("p", { textContent: m.text }));
    if (m.img) {
      const img = chatEl("img", { alt: "screenshot", title: "🔍" });
      img.addEventListener("click", () => img.classList.toggle("big"));
      if (chatImages.has(m.img)) img.src = chatImages.get(m.img);
      else fetchImage(m.img).then(r => { if (r.ok) { img.src = "data:image/jpeg;base64," + r.data; chatImages.set(m.img, img.src); } });
      bubble.append(img);
    }
    return bubble;
  }));
  list.scrollTop = list.scrollHeight;
}

// ---------- web pública: botón y ventana del comprador ----------
function chatBuyer() {
  const lang = () => CHAT_T[document.documentElement.lang] || CHAT_T.en;
  const read = () => { try { return JSON.parse(localStorage.getItem("account")); } catch { return null; } };
  const dialog = chatEl("dialog", { className: "chatbox" });
  const button = chatEl("button", { id: "chat-open", type: "button", textContent: "💬" });
  const label = () => { button.title = lang().open; button.setAttribute("aria-label", lang().open); };
  document.body.append(button, dialog);
  label();
  new MutationObserver(label).observe(document.documentElement, { attributeFilter: ["lang"] });
  let email = "", timer = 0;

  const errorText = (t, e) => t["e_" + e] || t.e_net;
  const call = async data => { try { return await api(data); } catch { return { ok: false, error: "net" }; } };

  function frame(...kids) {
    const t = lang();
    const note = chatEl("p", { className: "paynote", role: "status" });
    dialog.replaceChildren(chatEl("h3", { textContent: t.title }), chatEl("p", { className: "hint", textContent: t.privacy }), ...kids, note,
      chatEl("button", { type: "button", className: "link", textContent: t.close, onclick: () => dialog.close() }));
    return note;
  }

  function signIn(step) {
    const t = lang();
    const input = step === "mail"
      ? chatEl("input", { type: "email", required: true, placeholder: t.email, autocomplete: "email" })
      : chatEl("input", { required: true, placeholder: t.code, inputMode: "numeric", maxLength: 6, autocomplete: "one-time-code" });
    const form = chatEl("form", { className: "stack" }, input, chatEl("button", { className: "btn hot", textContent: step === "mail" ? t.send_code : t.enter }));
    const note = frame(form);
    form.onsubmit = async e => {
      e.preventDefault();
      note.textContent = "…";
      if (step === "mail") email = input.value;
      const r = await call(step === "mail" ? { action: "userCode", email } : { action: "userVerify", email, code: input.value });
      if (!r.ok) { note.textContent = errorText(t, r.error); return; }
      if (step === "mail") return signIn("code");
      localStorage.setItem("account", JSON.stringify({ token: r.token, email: r.email }));
      conversation();
    };
  }

  async function conversation() {
    const account = read();
    if (!account) return signIn("mail");
    const t = lang();
    const list = chatEl("div", { className: "chatlist" });
    const name = chatEl("input", { placeholder: t.name, maxLength: 64, required: true });
    const message = chatEl("textarea", { placeholder: t.message, maxLength: 500, rows: 2 });
    const file = chatEl("input", { type: "file", accept: "image/*" });
    const send = chatEl("button", { className: "btn hot", textContent: t.send });
    const form = chatEl("form", { className: "stack" }, name, message, chatEl("label", { className: "chatfile" }, chatEl("span", { textContent: "📎 " + t.attach }), file), send);
    const note = frame(list, form);
    const fetchImage = img => call({ action: "chatImage", token: account.token, img });
    let count = -1;
    const paint = r => {
      if (!r.ok) {
        if (r.error === "session") { localStorage.removeItem("account"); clearInterval(timer); signIn("mail"); }
        else note.textContent = errorText(t, r.error);
        return false;
      }
      if (r.name && !name.value) name.value = r.name;
      if (r.messages.length !== count) {
        count = r.messages.length;
        if (count) chatBubbles(list, r.messages, { user: t.you, owner: t.owner }, fetchImage);
        else list.replaceChildren(chatEl("p", { className: "hint", textContent: t.empty }));
      }
      return true;
    };
    form.onsubmit = async e => {
      e.preventDefault();
      send.disabled = true;
      note.textContent = "…";
      let image = "";
      try { if (file.files[0]) image = await chatShrink(file.files[0]); }
      catch { note.textContent = t.e_image; send.disabled = false; return; }
      if (paint(await call({ action: "chatSend", token: account.token, name: name.value, text: message.value, image }))) {
        message.value = file.value = "";
        note.textContent = t.sent;
      }
      send.disabled = false;
    };
    if (window.chatDraft) { message.value = window.chatDraft; window.chatDraft = ""; }
    paint(await call({ action: "chatMine", token: account.token }));
    clearInterval(timer);
    timer = setInterval(async () => { if (dialog.open && !document.hidden) paint(await call({ action: "chatMine", token: account.token })); }, 30000);
  }

  button.addEventListener("click", () => { dialog.showModal(); conversation(); });
  dialog.addEventListener("close", () => clearInterval(timer));
}

// ---------- panel del dueño ----------
function chatOwner(box, getToken) {
  const people = chatEl("ul");
  const view = chatEl("div");
  const note = chatEl("p", { className: "paynote", role: "status" });
  const refresh = chatEl("button", { type: "button", className: "btn ghost", textContent: "Check for new messages", onclick: () => load() });
  box.append(chatEl("h3", { textContent: "Private messages (payment screenshots)" }),
    chatEl("p", { className: "hint", textContent: "1. Click a name. 2. Look at the screenshot AND check in your payment app that the money really arrived (a screenshot can be faked). 3. Approve them above, under “Waiting for approval”. Chats with no activity are deleted after 90 days." }),
    refresh, people, view, note);
  const call = async data => {
    try {
      const r = await api({ ...data, token: getToken() });
      note.textContent = r.ok ? "" : "Could not do that. Sign in again if it keeps happening.";
      return r;
    } catch { note.textContent = "Cannot reach the server."; return { ok: false }; }
  };

  function open(id, r) {
    const list = chatEl("div", { className: "chatlist" });
    const answer = chatEl("textarea", { placeholder: "Write a reply", maxLength: 500, rows: 2, required: true });
    const form = chatEl("form", { className: "stack" }, answer, chatEl("button", { className: "btn hot", textContent: "Send reply" }));
    form.onsubmit = async e => {
      e.preventDefault();
      const done = await call({ action: "chatReply", id, text: answer.value });
      if (done.ok) open(id, done);
    };
    const remove = chatEl("button", { type: "button", className: "no", textContent: "Delete this chat", onclick: async () => {
      if (confirm(`Delete the chat with ${r.name} and its screenshots?`) && (await call({ action: "chatDelete", id })).ok) { view.replaceChildren(); load(); }
    } });
    view.replaceChildren(chatEl("h4", { textContent: `${r.name} — ${r.email}` }), list, form, remove);
    chatBubbles(list, r.messages, { user: r.name, owner: "You" }, img => call({ action: "chatImage", id, img }));
  }

  async function load() {
    if (!getToken()) return;
    const r = await call({ action: "chatList" });
    if (!r.ok) return;
    people.replaceChildren(...r.threads.map(t => chatEl("li", {},
      chatEl("span", { textContent: `${t.unread ? "🔴 " + t.unread + " new — " : ""}${t.name} — ${t.email} — ${new Date(t.last * 1000).toLocaleDateString()}` }),
      chatEl("button", { type: "button", className: "yes", textContent: "Open", onclick: async () => {
        const one = await call({ action: "chatOpen", id: t.id });
        if (one.ok) { open(t.id, one); load(); }
      } }))));
    if (!r.threads.length) people.append(chatEl("li", { textContent: "No messages yet." }));
  }
  return { load, clear: () => { people.replaceChildren(); view.replaceChildren(); chatImages.clear(); } };
}
