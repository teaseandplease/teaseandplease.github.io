// Traducciones. El inglés está escrito en index.html.
const T = (() => {
  const keys = "nav_club,nav_vip,nav_gallery,nav_team,nav_faq,hero_sub,hero_vip,hero_look,club_title,c_stage,c_stage_t,c_bar,c_bar_t,c_room,c_room_t,c_priv,c_priv_t,c_bottle,c_bottle_t,c_collars,c_collars_t,vip_title,vip_lead,per_week,v1,v2,v3,v4,v5,buy_vip,best,per_month,p1,p2,p3,p4,p5,buy_prem,gift_title,g1,g2,g3,g4,office_note,soon_title,soon_text,gal_title,team_title,owner,coowner,faq_title,q1,a1,q2,a2,q3,a3,q4,a4,foot,buy_text,close,no_links".split(",");
  const vip = ' <span class="tag">VIP</span>';
  const make = s => {
    const v = s.trim().split("\n").map(x => x.trim());
    return Object.fromEntries(keys.map((k, i) => [k, ["c_room","c_priv","c_bottle","c_collars"].includes(k) ? v[i] + vip : v[i]]));
  };
  return {
    enExtra: {
      no_links: "Registered. Ask the owner in-world how to pay.",
      reg_ok: "Registered! Now pay with one of these options. When the owner confirms, the world gives you the role. Send your payment screenshot in the private chat: requests not confirmed within 24 hours are cancelled (you can send it again).",
      reg_err: "Could not register. Please try again.",
      acc_badcode: "Wrong or expired code.",
      acc_wait: "Wait a minute before asking for another code.",
      acc_limit: "Too many codes today. Try tomorrow.",
      acc_taken: "That name is already pending with another email."
    },
    // Textos de la cuenta y del registro
    account: {
      es: { acc_email: "Entra con tu correo", acc_send: "Enviarme un código", acc_code: "Escribe el código que te enviamos", acc_enter: "Entrar", acc_other: "Usar otro correo", acc_out: "Salir", acc_badcode: "Código incorrecto o caducado.", acc_wait: "Espera un minuto antes de pedir otro código.", acc_limit: "Demasiados códigos hoy. Prueba mañana.", acc_taken: "Ese nombre ya está pendiente con otro correo." },
      pt: { acc_email: "Entre com seu e-mail", acc_send: "Enviar código", acc_code: "Digite o código que enviamos", acc_enter: "Entrar", acc_other: "Usar outro e-mail", acc_out: "Sair", acc_badcode: "Código errado ou expirado.", acc_wait: "Aguarde um minuto para pedir outro código.", acc_limit: "Muitos códigos hoje. Tente amanhã.", acc_taken: "Esse nome já está pendente com outro e-mail." },
      fr: { acc_email: "Connecte-toi avec ton e-mail", acc_send: "M'envoyer un code", acc_code: "Saisis le code reçu par e-mail", acc_enter: "Se connecter", acc_other: "Utiliser un autre e-mail", acc_out: "Se déconnecter", acc_badcode: "Code faux ou expiré.", acc_wait: "Attends une minute avant un nouveau code.", acc_limit: "Trop de codes aujourd'hui. Réessaie demain.", acc_taken: "Ce nom est déjà en attente avec un autre e-mail." },
      de: { acc_email: "Mit E-Mail anmelden", acc_send: "Code senden", acc_code: "Gib den Code aus der E-Mail ein", acc_enter: "Anmelden", acc_other: "Andere E-Mail verwenden", acc_out: "Abmelden", acc_badcode: "Code falsch oder abgelaufen.", acc_wait: "Warte eine Minute für einen neuen Code.", acc_limit: "Zu viele Codes heute. Versuch es morgen.", acc_taken: "Dieser Name wartet schon mit einer anderen E-Mail." },
      ja: { acc_email: "メールでサインイン", acc_send: "コードを送る", acc_code: "メールで届いたコードを入力", acc_enter: "サインイン", acc_other: "別のメールを使う", acc_out: "サインアウト", acc_badcode: "コードが違うか期限切れです。", acc_wait: "次のコードまで1分お待ちください。", acc_limit: "本日の上限です。明日お試しください。", acc_taken: "その名前は別のメールで申請中です。" }
    },
    more: {
      es: { reg_name: "Tu nombre exacto de VRChat", reg_send: "Registrarme", reg_ok: "¡Registrado! Paga con una de estas opciones. Cuando el dueño confirme, el mundo te da el rol. Manda la captura del pago por el chat privado: si no se confirma en 24 horas, la solicitud se cancela (puedes volver a enviarla).", reg_err: "No se pudo registrar. Prueba otra vez.", no_links: "Registrado. Pregunta al dueño dentro del mundo cómo pagar.", a1: "Registra aquí tu nombre exacto de VRChat y paga. Cuando el dueño confirme el pago, el mundo te da el rol solo en unos minutos." },
      pt: { reg_name: "Seu nome exato no VRChat", reg_send: "Registrar", reg_ok: "Registrado! Pague com uma destas opções. Quando o dono confirmar, o mundo dá o cargo. Envie o comprovante pelo chat privado: pedidos não confirmados em 24 horas são cancelados (você pode enviar de novo).", reg_err: "Não foi possível registrar. Tente de novo.", no_links: "Registrado. Pergunte ao dono no mundo como pagar.", a1: "Registre aqui seu nome exato do VRChat e pague. Quando o dono confirmar, o mundo dá o cargo sozinho em alguns minutos." },
      fr: { reg_name: "Ton nom VRChat exact", reg_send: "M'inscrire", reg_ok: "Inscrit ! Paie avec l'un de ces moyens. Dès que le propriétaire confirme, le monde te donne le rôle. Envoie la capture du paiement dans le chat privé : sans confirmation sous 24 heures, la demande est annulée (tu peux la renvoyer).", reg_err: "Inscription impossible. Réessaie.", no_links: "Inscrit. Demande au propriétaire dans le monde comment payer.", a1: "Inscris ton nom VRChat exact ici et paie. Quand le propriétaire confirme, le monde te donne le rôle en quelques minutes." },
      de: { reg_name: "Dein genauer VRChat-Name", reg_send: "Registrieren", reg_ok: "Registriert! Bezahle mit einer dieser Optionen. Nach der Bestätigung gibt dir die Welt die Rolle. Schick den Zahlungs-Screenshot im privaten Chat: Anfragen ohne Bestätigung innerhalb von 24 Stunden werden storniert (du kannst sie erneut senden).", reg_err: "Registrierung fehlgeschlagen. Bitte erneut versuchen.", no_links: "Registriert. Frag den Besitzer in der Welt, wie du bezahlst.", a1: "Trage hier deinen genauen VRChat-Namen ein und bezahle. Nach der Bestätigung gibt dir die Welt die Rolle in wenigen Minuten." },
      ja: { reg_name: "正確なVRChat名", reg_send: "登録する", reg_ok: "登録しました。次の方法で支払ってください。オーナーが確認するとワールドが役職を付与します。支払いのスクリーンショットを個人チャットで送ってください。24時間以内に確認されない申請は取り消されます（再送できます）。", reg_err: "登録できませんでした。もう一度お試しください。", no_links: "登録しました。支払い方法はワールド内でオーナーに聞いてください。", a1: "正確なVRChat名を登録して支払ってください。オーナーが確認すると数分で役職が付与されます。" }
    },
    es: make(`El club
VIP
Galería
Equipo
Preguntas
Noches de neón, bailarinas en directo y un mundo VIP para ti.
Quiero VIP
Ver por dentro
Dentro del club
Escenario principal
Barras de baile, luces de neón y música que mueve la sala.
La barra
Pide una bebida, coge un taburete y conoce gente.
Sala VIP
Un salón privado redondo con su propia barra y bailarina.
Sala privada
Tu propia barra de baile y sillones, lejos de la gente.
Juego de la botella
Verdad, retos y risas en los sofás morados.
Collares VIP
Elige un collar con joyas del expositor y luce tu estatus.
Elige tu corona
Dos formas de entrar en el círculo.
/ semana
Dura 7 días desde que lo recibes
Corona VIP sobre tu cabeza
Sala VIP, sala privada y juego de la botella
Acceso a escenario, backstage, barra y cabina DJ
Collares VIP
Quiero VIP
La mejor opción
/ mes
Dura un mes (30 días)
Todo lo que incluye el VIP
Corona Premium exclusiva azul y dorada
<b>Regala un VIP</b> a cualquier invitado sin rol
Quítalo y dáselo a otra persona cuando quieras
Quiero Premium
Cómo funciona regalar un VIP
Con Premium, abre la pestaña GIFT VIP dentro del mundo.
Elige a un amigo de la lista. Solo uno a la vez.
Tu amigo recibe VIP con todos sus accesos.
Dura hasta que acabe tu Premium, salvo que se lo quites o lo pases.
La oficina del jefe no está incluida en ningún VIP.
Vienen más cosas VIP
Nuevas ventajas, juegos y sorpresas para los VIP. Atentos.
Galería
Quién está detrás del club
Dueño
Co-dueña
Preguntas
¿Cómo recibo mi VIP?
Paga tu plan, dile al dueño o la co-dueña tu nombre exacto de VRChat y te dan el rol dentro del mundo.
¿Se renueva solo?
No. El VIP acaba a la semana y el Premium al mes. El mundo no cobra nada automáticamente.
¿Puedo regalar más de un VIP?
No. Premium incluye un VIP regalado a la vez. Puedes pasarlo a otra persona.
¿Quién puede entrar?
Solo adultos (18+). Respeta las normas del club y las de la comunidad de VRChat.
Comunidad de VRChat hecha por fans. Sin relación con VRChat Inc. Solo adultos (18+).
Paga con una de estas opciones y envía al dueño tu nombre exacto de VRChat.
Cerrar
Pregunta al dueño o a la co-dueña dentro del mundo cómo pagar.`),
    pt: make(`O clube
VIP
Galeria
Equipe
Dúvidas
Noites neon, dançarinas ao vivo e um mundo VIP só seu.
Quero VIP
Ver por dentro
Por dentro do clube
Palco principal
Barras de pole, luzes neon e música que agita a sala.
O bar
Peça uma bebida, sente-se e conheça gente.
Sala VIP
Um lounge redondo com bar e dançarina próprios.
Sala privada
Seu próprio pole e poltronas, longe da multidão.
Jogo da garrafa
Verdade, desafios e risadas nos sofás roxos.
Coleiras VIP
Escolha uma coleira com joias no expositor e mostre seu status.
Escolha sua coroa
Duas formas de entrar no círculo.
/ semana
Dura 7 dias a partir do recebimento
Coroa VIP sobre a cabeça
Sala VIP, sala privada e jogo da garrafa
Acesso ao palco, bastidores, bar e cabine do DJ
Coleiras VIP
Quero VIP
Melhor opção
/ mês
Dura um mês (30 dias)
Tudo o que o VIP inclui
Coroa Premium exclusiva azul e dourada
<b>Presenteie um VIP</b> a qualquer convidado sem cargo
Retire e passe para outra pessoa quando quiser
Quero Premium
Como funciona presentear um VIP
Com o Premium, abra a aba GIFT VIP dentro do mundo.
Escolha um amigo da lista. Apenas um por vez.
Seu amigo recebe VIP com todos os acessos.
Dura até o fim do seu Premium, a menos que você retire ou repasse.
O escritório do chefe não está incluído em nenhum VIP.
Mais diversão VIP vem aí
Novas vantagens, jogos e surpresas para VIPs. Fique ligado.
Galeria
Quem está por trás do clube
Dono
Codona
Dúvidas
Como recebo meu VIP?
Pague o plano, informe ao dono ou à codona seu nome exato no VRChat e receba o cargo no mundo.
Renova sozinho?
Não. O VIP acaba em uma semana e o Premium em um mês. O mundo não cobra nada automaticamente.
Posso presentear mais de um VIP?
Não. O Premium inclui um VIP por vez. Você pode passá-lo a outra pessoa.
Quem pode entrar?
Somente adultos (18+). Siga as regras do clube e da comunidade VRChat.
Comunidade de VRChat feita por fãs. Sem vínculo com a VRChat Inc. Somente adultos (18+).
Pague com uma destas opções e envie ao dono seu nome exato no VRChat.
Fechar
Pergunte ao dono ou à codona no mundo como pagar.`),
    fr: make(`Le club
VIP
Galerie
Équipe
FAQ
Nuits néon, danseuses en direct et un monde VIP rien qu'à toi.
Devenir VIP
Voir l'intérieur
À l'intérieur du club
Scène principale
Barres de pole, néons et musique qui fait vibrer la salle.
Le bar
Commande un verre, prends un tabouret et rencontre du monde.
Salon VIP
Un salon rond privé avec son bar et sa danseuse.
Salle privée
Ta barre de pole et tes fauteuils, loin de la foule.
Jeu de la bouteille
Vérités, défis et rires sur les canapés violets.
Colliers VIP
Choisis un collier à bijoux dans la vitrine et affiche ton statut.
Choisis ta couronne
Deux façons d'entrer dans le cercle.
/ semaine
Valable 7 jours à partir de la réception
Couronne VIP au-dessus de la tête
Salon VIP, salle privée et jeu de la bouteille
Accès à la scène, aux coulisses, au bar et à la cabine DJ
Colliers VIP
Devenir VIP
Le meilleur choix
/ mois
Valable un mois (30 jours)
Tout ce que comprend le VIP
Couronne Premium exclusive bleu et or
<b>Offre un VIP</b> à un invité sans rôle
Retire-le et donne-le à quelqu'un d'autre quand tu veux
Prendre Premium
Comment offrir un VIP
En Premium, ouvre l'onglet GIFT VIP dans le monde.
Choisis un ami dans la liste. Un seul à la fois.
Ton ami reçoit le VIP avec tous ses accès.
Il dure jusqu'à la fin de ton Premium, sauf si tu le reprends ou le transfères.
Le bureau du patron n'est inclus dans aucun VIP.
D'autres surprises VIP arrivent
De nouveaux avantages, jeux et surprises pour les VIP.
Galerie
Les personnes derrière le club
Propriétaire
Copropriétaire
Questions
Comment recevoir mon VIP ?
Paie ton offre, donne ton nom VRChat exact au propriétaire ou à la copropriétaire, et reçois le rôle dans le monde.
Le VIP se renouvelle-t-il ?
Non. Le VIP dure une semaine et le Premium un mois. Le monde ne prélève rien automatiquement.
Puis-je offrir plusieurs VIP ?
Non. Premium inclut un seul VIP offert à la fois, que tu peux transférer.
Qui peut venir ?
Adultes uniquement (18+). Respecte les règles du club et de la communauté VRChat.
Communauté VRChat créée par des fans. Sans lien avec VRChat Inc. Adultes uniquement (18+).
Paie avec l'un de ces moyens, puis envoie ton nom VRChat exact au propriétaire.
Fermer
Demande au propriétaire ou à la copropriétaire dans le monde comment payer.`),
    de: make(`Der Club
VIP
Galerie
Team
FAQ
Neonnächte, Live-Tänzerinnen und deine eigene VIP-Welt.
VIP holen
Reinschauen
Im Club
Hauptbühne
Pole-Stangen, Neonlicht und Musik, die den Raum bewegt.
Die Bar
Bestell einen Drink, nimm Platz und triff Leute.
VIP-Raum
Eine runde private Lounge mit eigener Bar und Tänzerin.
Privatraum
Deine eigene Stange und Sessel, weit weg vom Trubel.
Flaschendrehen
Wahrheit, Pflicht und Lachen auf den lila Sofas.
VIP-Halsbänder
Such dir ein Schmuckhalsband aus der Vitrine und zeig deinen Status.
Wähle deine Krone
Zwei Wege in den inneren Kreis.
/ Woche
Gilt 7 Tage ab Erhalt
VIP-Krone über deinem Kopf
VIP-Raum, Privatraum und Flaschendrehen
Zugang zu Bühne, Backstage, Bar und DJ-Pult
VIP-Halsbänder
VIP holen
Beste Wahl
/ Monat
Gilt einen Monat (30 Tage)
Alles aus VIP
Exklusive blau-goldene Premium-Krone
<b>Verschenke ein VIP</b> an einen Gast ohne Rolle
Jederzeit zurücknehmen und weitergeben
Premium holen
So verschenkst du ein VIP
Öffne als Premium in der Welt den Reiter GIFT VIP.
Wähle einen Freund aus der Liste. Immer nur einen.
Dein Freund erhält VIP mit allen Zugängen.
Es gilt bis dein Premium endet, außer du nimmst es zurück oder gibst es weiter.
Das Chefbüro ist in keinem VIP enthalten.
Mehr VIP-Spaß kommt
Neue Vorteile, Spiele und Überraschungen für VIPs.
Galerie
Die Menschen hinter dem Club
Besitzer
Mitbesitzerin
Fragen
Wie bekomme ich mein VIP?
Bezahle, nenne dem Besitzer oder der Mitbesitzerin deinen genauen VRChat-Namen und erhalte die Rolle in der Welt.
Verlängert es sich selbst?
Nein. VIP endet nach einer Woche, Premium nach einem Monat. Die Welt bucht nichts automatisch ab.
Kann ich mehrere VIPs verschenken?
Nein. Premium enthält ein verschenktes VIP, das du weitergeben kannst.
Wer darf rein?
Nur Erwachsene (18+). Halte dich an die Clubregeln und die VRChat-Richtlinien.
Von Fans erstellte VRChat-Community. Keine Verbindung zu VRChat Inc. Nur ab 18.
Bezahle über eine dieser Optionen und sende dem Besitzer deinen genauen VRChat-Namen.
Schließen
Frag den Besitzer oder die Mitbesitzerin in der Welt, wie du bezahlst.`),
    ja: make(`クラブ
VIP
ギャラリー
スタッフ
よくある質問
ネオンの夜、ライブダンサー、そしてあなたのVIPの世界。
VIPになる
中を見る
クラブの中
メインステージ
ポール、ネオン、部屋を揺らす音楽。
バー
ドリンクを頼んで、座って、出会いましょう。
VIPルーム
専用バーとダンサーがいる円形の個室ラウンジ。
プライベートルーム
人混みを離れた専用のポールとソファ。
ボトル回し
紫のソファで真実か挑戦か。
VIPチョーカー
展示台から宝石のチョーカーを選んでステータスを示そう。
王冠を選ぼう
特別な仲間になる2つの方法。
/ 週
受け取った日から7日間
頭の上のVIP王冠
VIPルーム、プライベートルーム、ボトル回し
ステージ、楽屋、バー、DJブースに入場可
VIPチョーカー
VIPになる
おすすめ
/ 月
1か月（30日間）
VIPのすべての特典
青と金の限定Premium王冠
役職のないゲストに<b>VIPを1つプレゼント</b>
いつでも取り消して別の人に渡せる
Premiumになる
VIPのプレゼント方法
Premiumはワールド内でGIFT VIPタブを開きます。
リストから友達を1人選びます。同時に1人だけ。
友達はVIPのすべてのアクセスを得ます。
取り消しや譲渡がなければ、あなたのPremium終了まで有効です。
ボスのオフィスはどのVIPにも含まれません。
VIPのお楽しみはまだ増えます
新しい特典やゲームを準備中です。お楽しみに。
ギャラリー
クラブを支える人たち
オーナー
共同オーナー
よくある質問
VIPはどうやって受け取りますか？
支払い後、正確なVRChat名をオーナーか共同オーナーに伝えると、ワールド内で付与されます。
自動更新されますか？
いいえ。VIPは1週間、Premiumは1か月で終了します。ワールドが自動で請求することはありません。
VIPを複数プレゼントできますか？
いいえ。同時に1つだけです。別の人に移せます。
誰が参加できますか？
18歳以上の大人のみ。クラブのルールとVRChatのガイドラインを守ってください。
ファンによるVRChatコミュニティです。VRChat Inc.とは無関係です。18歳以上限定。
以下の方法で支払い、正確なVRChat名をオーナーに送ってください。
閉じる
支払い方法はワールド内でオーナーか共同オーナーに聞いてください。`)
  };
})();
