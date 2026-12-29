/*!
 * "Dasturlash asoslari" kursi — (c) Hakimov Bahtiyorjon Muzaffar o'g'li, 2026.
 * Barcha huquqlar himoyalangan. Materiallar faqat ko'rish va o'rganish uchun.
 * Ruxsatsiz ko'chirish, qayta joylash va tarqatish taqiqlanadi.
 */
(function () {
  "use strict";

  // ===== 1. SOZLAMALAR — havolalarni shu yerda o'zgartiring =====
  var SAYT = window.SAYT = {
    asl: "https://eduhakimov.github.io/dasturlash/",
    muallif: "Hakimov Bahtiyorjon Muzaffar o'g'li",
    qisqa: "Hakimov B.M.",
    telegram: "https://t.me/IT_yangi_qadam",
    discord: "https://discord.gg/vdVWnAvY7k", // COMMUNICATION serveri, muddatsiz
    youtube: "https://www.youtube.com/@Bahtiyor_Studio",
    playlist: "https://www.youtube.com/playlist?list=PLKk-oBfVKJgo",
    ilmiy: "https://eduhakimov.github.io/",
    // Dars raqami -> YouTube video ID. Yangi video chiqqanda shu yerga bitta qator qo'shiladi.
    videolar: {},
    // ===== Kurs tuzilishi (boshqa kursga ko'chirilganda faqat shu qism o'zgaradi) =====
    forum: "dasturlash-vazifalari",
    rolNomi: "Dasturlash asoslari",
    // Tarjimalar tayyor bo'lgach shu ro'yxatga "en", "ru", "zh" qo'shiladi
    tillar: ["uz"],
    // Word/Excel menyu nomlari tarjimasi bu kursda kerak emas
    dasturTil: false,
    // 1_Maruza_darslari/05_... -> 5-ma'ruza; 2_.../05_... -> 5-amaliy mashg‘ulot
    dars: function (yol) {
      var m = yol.match(/\/([123])_[^\/]+\/(\d{2})_[^\/]*$/);
      if (!m) { return null; }
      var n = parseInt(m[2], 10), mz = m[1] === "1";
      if (m[1] === "3" && this.tur3) { return { raqam: n, kalit: "l" + n, post: n + this.tur3.post, fayl: n + this.tur3.fayl }; }
      return { raqam: n, kalit: (mz ? "m" : "a") + n, post: n + (mz ? "-ma’ruza" : "-amaliy mashg‘ulot"), fayl: n + (mz ? "-maruza" : "-amaliy") };
    },
    ichkiRe: /\/[123]_[^\/]+\/\d{2}_/,
    chuqurRe: /\/[123]_[^\/]+\/[^\/]*$/,
    // alohida laboratoriya ro'yxati bor kurslarda qurish.py to'ldiradi: { post: "-laboratoriya ishi", fayl: "-lab" }
    tur3: null,
    blok: { sel: ".widget", teg: ".w-badge", sarl: ".w-title", joy: ".w-head" },
    testSel: 'section.sec[data-toc*="zini tekshirish"], section.sec[data-toc="Yakuniy test"], section.sec[data-toc="Mustahkamlash"]'
  };

  // ===== Tillar: uz / en / ru / zh (sahifa manzilidagi /en/, /ru/, /zh/ papkasidan aniqlanadi) =====
  var TIL = (function () { var m = decodeURIComponent(location.pathname).match(/\/(en|ru|zh)\//); return m ? m[1] : "uz"; })();
  var LUG = {"chop": {"uz": "Bu material mualliflik huquqi bilan himoyalangan. Chop etish taqiqlangan.", "en": "This material is protected by copyright. Printing is not allowed.", "ru": "Материал защищён авторским правом. Печать запрещена.", "zh": "本资料受版权保护，禁止打印。"}, "asl": {"uz": "Asl manba", "en": "Original source", "ru": "Оригинал", "zh": "原始来源"}, "video_dars": {"uz": "Video dars", "en": "Video lesson", "ru": "Видеоурок", "zh": "视频课"}, "videosi": {"uz": "-dars videosi", "en": " — lesson video", "ru": "-й урок — видео", "zh": "课视频"}, "yt_och": {"uz": "YouTube'da ochish", "en": "Open on YouTube", "ru": "Открыть на YouTube", "zh": "在YouTube打开"}, "yopish": {"uz": "Yopish", "en": "Close", "ru": "Закрыть", "zh": "关闭"}, "rol": {"uz": "To‘garak", "en": "To‘garak", "ru": "To‘garak", "zh": "To‘garak"}, "rol_sar": {"uz": "To‘garakda onlayn qatnashmoqchimisiz?", "en": "Want to join the club classes online?", "ru": "Хотите заниматься в кружке онлайн?", "zh": "想在线参加兴趣小组吗？"}, "rol_ol": {"uz": "Discord serverda <b>“%R”</b> rolini oling:", "en": "Get the <b>“%R”</b> role on the Discord server:", "ru": "Получите роль <b>«%R»</b> на Discord-сервере:", "zh": "在Discord服务器上领取<b>“%R”</b>身份组："}, "rol_1": {"uz": "Serverga kiring:", "en": "Join the server:", "ru": "Зайдите на сервер:", "zh": "加入服务器："}, "taklif": {"uz": "taklif havolasi", "en": "invite link", "ru": "ссылка-приглашение", "zh": "邀请链接"}, "rol_2": {"uz": "Chap yuqoridagi server nomini bosing → <b>Channels &amp; Roles</b> (Kanallar va rollar).", "en": "Click the server name in the top-left → <b>Channels &amp; Roles</b>.", "ru": "Нажмите на название сервера слева вверху → <b>Channels &amp; Roles</b> (Каналы и роли).", "zh": "点击左上角的服务器名称 → <b>Channels &amp; Roles</b>（频道与身份组）。"}, "rol_3": {"uz": "Savollarda <b>“%R”</b>ni belgilang — darsxona va vazifa kanallari ochiladi.", "en": "Pick <b>“%R”</b> in the questions — the classroom and homework channels will open.", "ru": "В вопросах отметьте <b>«%R»</b> — откроются каналы класса и заданий.", "zh": "在问题中选择<b>“%R”</b>——课堂和作业频道就会开放。"}, "vz_topsh": {"uz": "Vazifani topshirish", "en": "Submit your task", "ru": "Сдать задание", "zh": "提交作业"}, "saqlandi": {"uz": "✅ Rasm saqlandi:", "en": "✅ Image saved:", "ru": "✅ Снимок сохранён:", "zh": "✅ 图片已保存："}, "yuklab_papka": {"uz": "U kompyuteringizdagi <b>Yuklab olingan fayllar</b> (Downloads) papkasida.", "en": "You'll find it in your <b>Downloads</b> folder.", "ru": "Он в папке <b>Загрузки</b> (Downloads).", "zh": "它在你的<b>下载</b>（Downloads）文件夹里。"}, "qanday": {"uz": "Vazifani qanday topshiraman?", "en": "How do I submit my task?", "ru": "Как сдать задание?", "zh": "如何提交作业？"}, "q1": {"uz": "Har bir tajribani bajaring, keyin tajriba yonidagi <b>📸 Natijani rasmga olish</b> tugmasini bosing.", "en": "Complete each experiment, then press <b>📸 Save result as image</b> next to it.", "ru": "Выполните каждый опыт и нажмите рядом кнопку <b>📸 Сохранить результат</b>.", "zh": "完成每个实验后，点击旁边的<b>📸 保存结果截图</b>按钮。"}, "q2": {"uz": "Rasm darrov qurilmangizga yuklab olinadi.", "en": "The image downloads to your device right away.", "ru": "Снимок сразу скачается на ваше устройство.", "zh": "图片会立即下载到你的设备。"}, "q3": {"uz": "Discord serverdagi <code>%F</code> forumiga kiring va <b>“%N”</b> postini oching.", "en": "On the Discord server open the <code>%F</code> forum and the <b>“%N”</b> post.", "ru": "На Discord-сервере откройте форум <code>%F</code> и пост <b>«%N»</b>.", "zh": "在Discord服务器打开<code>%F</code>论坛中的<b>“%N”</b>帖子。"}, "q4": {"uz": "Rasm(lar)ni shu postga yuboring. Har bir dars rasmi faqat o‘z postiga yuboriladi.", "en": "Post your image(s) there. Each lesson's images go only to that lesson's post.", "ru": "Отправьте снимок(и) в этот пост. Снимки каждого урока — только в его пост.", "zh": "把图片发到这个帖子里。每节课的图片只发到对应的帖子。"}, "post": {"uz": "-dars vazifalari", "en": "-dars vazifalari", "ru": "-dars vazifalari", "zh": "-dars vazifalari"}, "dc_och": {"uz": "Discord'ni ochish", "en": "Open Discord", "ru": "Открыть Discord", "zh": "打开Discord"}, "ism_sar": {"uz": "Ismingizni yozing", "en": "Enter your name", "ru": "Введите своё имя", "zh": "请输入你的名字"}, "ism_izoh": {"uz": "Rasm ustiga ismingiz, dars va sana yoziladi — ustoz kim bajarganini biladi. Bir marta so‘raladi.", "en": "Your name, the lesson and the date are printed on the image so the teacher knows who did it. Asked only once.", "ru": "На снимке будут ваше имя, урок и дата — учитель увидит, кто выполнил. Спрашиваем один раз.", "zh": "图片上会写上你的名字、课程和日期，老师就知道是谁完成的。只问一次。"}, "ism_ph": {"uz": "Ism Familiya", "en": "First and last name", "ru": "Имя Фамилия", "zh": "姓名"}, "bekor": {"uz": "Bekor qilish", "en": "Cancel", "ru": "Отмена", "zh": "取消"}, "davom": {"uz": "Davom etish", "en": "Continue", "ru": "Продолжить", "zh": "继续"}, "tayyor": {"uz": "⏳ Tayyorlanmoqda…", "en": "⏳ Preparing…", "ru": "⏳ Готовим…", "zh": "⏳ 正在生成…"}, "xato": {"uz": "Rasmga olib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.\nYoki klaviaturada Win + Shift + S bosib, ekrandan rasm oling.", "en": "Couldn't create the image. Check your internet and try again.\nOr press Win + Shift + S to take a screenshot.", "ru": "Не удалось сделать снимок. Проверьте интернет и попробуйте ещё раз.\nИли нажмите Win + Shift + S, чтобы сделать скриншот.", "zh": "无法生成图片。请检查网络后重试。\n或按 Win + Shift + S 截图。"}, "tajriba": {"uz": "Tajriba", "en": "Experiment", "ru": "Опыт", "zh": "实验"}, "test_nat": {"uz": "Test natijasi", "en": "Test result", "ru": "Результат теста", "zh": "测试结果"}, "rasm_title": {"uz": "Natijani rasm qilib yuklab olish (Discord'ga yuborish uchun)", "en": "Download the result as an image (to send on Discord)", "ru": "Скачать результат картинкой (для отправки в Discord)", "zh": "将结果下载为图片（用于发送到Discord）"}, "rasm_btn": {"uz": "📸 Natijani rasmga olish", "en": "📸 Save result as image", "ru": "📸 Сохранить результат", "zh": "📸 保存结果截图"}, "ogoh": {"uz": "<b>Bu nusxa ruxsatsiz ko'chirilgan.</b><br>“Dasturlash asoslari” kursi mualliflik huquqi bilan himoyalangan.<br>Muallif:", "en": "<b>This copy was made without permission.</b><br>This course is protected by copyright.<br>Author:", "ru": "<b>Эта копия сделана без разрешения.</b><br>Этот курс защищён авторским правом.<br>Автор:", "zh": "<b>此副本未经授权。</b><br>本课程受版权保护。<br>作者："}, "panel": {"uz": "Kurs havolalari", "en": "Course links", "ru": "Ссылки курса", "zh": "课程链接"}, "vz_btn": {"uz": "📤 Vazifa topshirish", "en": "📤 Submit task", "ru": "📤 Сдать задание", "zh": "📤 提交作业"}, "kurs": {"uz": ":ik-qadam: Kurs", "en": ":ik-qadam: Course", "ru": ":ik-qadam: Курс", "zh": ":ik-qadam: 课程"}, "muallif": {"uz": "Muallif", "en": "Author", "ru": "Автор", "zh": "作者"}, "yigish": {"uz": "Panelni yig‘ish", "en": "Collapse panel", "ru": "Свернуть панель", "zh": "收起面板"}, "til": {"uz": "Til", "en": "Language", "ru": "Язык", "zh": "语言"}, "dars": {"uz": "-dars", "en": " lesson", "ru": "-й урок", "zh": "课"}, "dt": {"uz": "Dastur", "en": "Apps", "ru": "Программы", "zh": "软件"}, "dt_izoh": {"uz": "Darsdagi dastur nomlari (menyu, tugmalar) qaysi tilda ko‘rsatilsin: kompyuteringizdagi Word/Excel/Windows tiliga moslang", "en": "Language of app names in lessons (menus, buttons): match the language of Word/Excel/Windows on your computer", "ru": "Язык названий в программах (меню, кнопки): выберите язык Word/Excel/Windows на вашем компьютере", "zh": "课程中软件界面名称（菜单、按钮）的语言：请与你电脑上 Word/Excel/Windows 的语言一致"}};
  function t(k) { var x = LUG[k]; return x ? (x[TIL] || x.uz) : k; }

  // ===== 2. Ruxsat etilgan manzillar (boshqa joyga ko'chirilsa ogohlantirish chiqadi) =====
  var host = location.hostname;
  var ruxsat = host === "eduhakimov.uz" || host === "eduhakimov.github.io" || host === "localhost" || host === "127.0.0.1";

  // Saytni boshqa sayt ichiga (iframe) joylashni taqiqlash
  try { if (window.top !== window.self) { window.top.location = window.self.location.href; } } catch (e) { }

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    for (var k in attrs) { n.setAttribute(k, attrs[k]); }
    if (html != null) { n.innerHTML = html; }
    return n;
  }

  // ===== 3. Himoya uslublari =====
  var css =
    "html,body{-webkit-user-select:none;-moz-user-select:none;user-select:none;-webkit-touch-callout:none}" +
    "input,textarea,select,[contenteditable],[contenteditable] *{-webkit-user-select:text;user-select:text}" +
    "img,svg,video,canvas{-webkit-user-drag:none}" +
    "@media print{body>*{display:none!important}body:after{content:'" + t("chop") + " " + t("asl") + ": " + SAYT.asl.replace(/^https?:\/\//, "").replace(/\/$/, "") + "';display:block;padding:40px;font:18px sans-serif}}" +
    ".ks-suv{position:fixed;inset:0;pointer-events:none;z-index:2147483000;opacity:.045;" +
    "background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='420' height='220'><text x='10' y='120' transform='rotate(-22 210 110)' font-family='Arial' font-size='17' fill='%23888'>%C2%A9 Hakimov B.M. %C2%B7 " + SAYT.asl.replace(/^https?:\/\//, "").replace(/\/$/, "") + "</text></svg>\")}" +
    ".ks-panel{position:fixed;right:14px;bottom:14px;z-index:2147483001;display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;max-width:calc(100vw - 28px);font:600 13px/1 system-ui,-apple-system,Segoe UI,sans-serif}" +
    ".ks-panel a,.ks-panel button{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:999px;border:1px solid rgba(127,127,127,.35);background:rgba(20,21,23,.86);color:#fff;text-decoration:none;cursor:pointer;backdrop-filter:blur(6px);box-shadow:0 2px 10px rgba(0,0,0,.18)}" +
    ".ks-panel a:hover,.ks-panel button:hover{background:#1f5fa8}" +
    ".ks-panel .ks-yt{background:#c4302b;border-color:#c4302b}" +
    ".ks-panel .ks-til{display:inline-flex;gap:2px;padding:2px;border-radius:999px;background:rgba(20,21,23,.86);border:1px solid rgba(127,127,127,.35)}" +
    ".ks-panel .ks-til a{padding:6px 9px;border:0;box-shadow:none;background:transparent}" +
    ".ks-panel .ks-til a[aria-current]{background:#1f5fa8}" +
    ".ks-panel .ks-dt-l{padding:0 6px 0 8px;color:#cfd2d6;font-weight:600;display:inline-flex;align-items:center}" +
    ".ks-panel.ks-yopiq a:not(.ks-tog),.ks-panel.ks-yopiq .ks-til{display:none}" +
    ".ks-oyna{position:fixed;inset:0;z-index:2147483002;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:16px}" +
    ".ks-oyna>div{width:min(960px,100%);background:#141517;border-radius:12px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.5)}" +
    ".ks-oyna iframe{display:block;width:100%;aspect-ratio:16/9;border:0}" +
    ".ks-oyna p{margin:0;padding:10px 14px;color:#cfd2d6;font:13px system-ui,sans-serif;display:flex;justify-content:space-between;gap:10px}" +
    ".ks-oyna p a{color:#7fb2f0}" +
    ".ks-ogoh{position:fixed;inset:0;z-index:2147483646;background:#141517;color:#e8e8e6;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;font:16px/1.6 system-ui,sans-serif}" +
    ".ks-ogoh a{color:#7fb2f0}";

  function qoshUslub() {
    var s = el("style", { "data-ks": "1" });
    s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }
  qoshUslub();

  // ===== 4. Nusxalash, o'ng tugma, saqlash va ko'zdan kechirish qisqa tugmalarini cheklash =====
  function maydonmi(t) {
    // input maydonlari va darsdagi klaviatura mashqlari ([data-keys]) cheklanmaydi
    return t && t.closest && t.closest("input,textarea,select,[contenteditable],[data-keys]");
  }
  document.addEventListener("contextmenu", function (e) { if (!maydonmi(e.target)) { e.preventDefault(); } });
  ["copy", "cut"].forEach(function (ev) {
    document.addEventListener(ev, function (e) { if (!maydonmi(e.target)) { e.preventDefault(); } });
  });
  document.addEventListener("dragstart", function (e) {
    var tg = e.target;
    if (tg && (tg.tagName === "IMG" || tg.tagName === "A" || tg.tagName === "svg")) { e.preventDefault(); }
  });
  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase();
    var ctrl = e.ctrlKey || e.metaKey;
    var taqiq =
      k === "f12" ||
      (ctrl && (k === "s" || k === "u" || k === "p")) ||
      (ctrl && e.shiftKey && (k === "i" || k === "j" || k === "c")) ||
      (ctrl && (k === "c" || k === "x" || k === "a") && !maydonmi(e.target));
    if (taqiq) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  // ===== 5. Dars raqamini aniqlash =====
  var yol = decodeURIComponent(location.pathname);
  var DARS = SAYT.dars(yol);
  var darsRaqam = DARS ? DARS.raqam : null;
  var ildiz = SAYT.chuqurRe.test(yol) ? "../" : "";
  var ichki = SAYT.ichkiRe.test(yol);

  // Shu sahifaning boshqa tildagi manzili: /savodxonlik/<til>/<modul>/<dars>.html
  function tilManzil(L) {
    var chuqur = ildiz === "../" ? 1 : 0;
    var q = location.pathname.split("/");
    var fayl = q.slice(q.length - 1 - chuqur);
    var bosh = q.slice(0, q.length - 1 - chuqur);
    if (TIL !== "uz") { bosh.pop(); }
    if (L !== "uz") { bosh.push(L); }
    return bosh.concat(fayl).join("/") + location.hash;
  }

  function videoOyna(id) {
    var o = el("div", { "class": "ks-oyna", role: "dialog", "aria-label": t("video_dars") });
    o.innerHTML =
      "<div><iframe src='https://www.youtube-nocookie.com/embed/" + id + "?rel=0&modestbranding=1&autoplay=1&hl=" + TIL + "&cc_lang_pref=" + TIL + "&cc_load_policy=1' allow='autoplay; encrypted-media; picture-in-picture; fullscreen' allowfullscreen title='Video dars'></iframe>" +
      "<p><span>" + darsRaqam + t("videosi") + " · " + SAYT.qisqa + "</span><span><a href='https://youtu.be/" + id + "' target='_blank' rel='noopener'>" + t("yt_och") + "</a> · <a href='#' data-yop='1'>" + t("yopish") + " ✕</a></span></p></div>";
    o.addEventListener("click", function (e) {
      if (e.target === o || (e.target.getAttribute && e.target.getAttribute("data-yop"))) { e.preventDefault(); o.remove(); }
    });
    document.addEventListener("keydown", function esc(e) { if (e.key === "Escape") { o.remove(); document.removeEventListener("keydown", esc); } });
    document.body.appendChild(o);
  }

  // ===== 6. Vazifa topshirish: tajriba natijasini rasmga olish va Discord'ga yuborish =====
  var VZ = {
    forum: SAYT.forum,
    rol: SAYT.rolNomi,
    // html2canvas-pro: zamonaviy CSS ranglarini (color(), oklch) ham tushunadi
    h2c: "https://cdn.jsdelivr.net/npm/html2canvas-pro@1.5.8/dist/html2canvas-pro.min.js"
  };
  var vzCss =
    ".ks-rasm{margin-left:auto;display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;border:1px solid rgba(127,127,127,.4);background:#1f5fa8;color:#fff;font:600 12.5px/1 system-ui,-apple-system,Segoe UI,sans-serif;cursor:pointer;white-space:nowrap}" +
    ".ks-rasm:hover{background:#2a74c9}.ks-rasm[disabled]{opacity:.6;cursor:wait}" +
    ".ks-rasm-joy{display:flex;justify-content:flex-end;margin:10px 0 0}" +
    ".ks-muhr{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 16px;padding:10px 14px;margin:0 0 12px;border-radius:10px;background:#1f5fa8;color:#fff;font:600 13px/1.4 system-ui,-apple-system,Segoe UI,sans-serif}" +
    ".ks-muhr b{font-weight:800}" +
    ".ks-qadam{position:fixed;inset:0;z-index:2147483003;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px}" +
    ".ks-qadam>div{width:min(560px,100%);max-height:calc(100vh - 32px);overflow:auto;background:#141517;color:#e8e8e6;border-radius:14px;padding:20px 22px;box-shadow:0 10px 40px rgba(0,0,0,.5);font:15px/1.55 system-ui,-apple-system,Segoe UI,sans-serif}" +
    ".ks-qadam h3{margin:0 0 10px;font-size:18px;color:#fff}.ks-qadam ol{margin:0 0 12px;padding-left:22px}.ks-qadam li{margin:4px 0}" +
    ".ks-qadam .ks-ok{background:#1d3b24;border:1px solid #2f6b3c;border-radius:10px;padding:10px 12px;margin:0 0 12px}" +
    ".ks-qadam .ks-rol{background:#232428;border-radius:10px;padding:10px 12px;margin:0 0 12px;font-size:14px}" +
    ".ks-qadam input{width:100%;box-sizing:border-box;margin:6px 0 12px;padding:10px 12px;border-radius:8px;border:1px solid #444;background:#0f1012;color:#fff;font-size:15px}" +
    ".ks-qadam .ks-tg{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}" +
    ".ks-qadam .ks-tg a,.ks-qadam .ks-tg button{padding:9px 14px;border-radius:999px;border:0;font:600 14px system-ui,sans-serif;cursor:pointer;text-decoration:none;color:#fff;background:#3a3c42}" +
    ".ks-qadam .ks-tg .ks-asosiy{background:#5865f2}.ks-qadam .ks-tg .ks-kok{background:#1f5fa8}" +
    ".ks-qadam code{background:#2b2d31;padding:1px 6px;border-radius:5px}";

  function darsNomi() {
    // sarlavha: "20-mashg‘ulot · Raqamli xavfsizlik" / "Lesson 20 · Digital Security"
    return (document.title || "").replace(/\s*[|].*$/, "").trim();
  }
  function ismOl() { try { return localStorage.getItem("ks-ism") || ""; } catch (x) { return ""; } }
  function ismSaqla(v) { try { localStorage.setItem("ks-ism", v); } catch (x) { } }
  function fayl(s) { return s.replace(/[\\\/:*?"<>|]+/g, "").replace(/\s+/g, "_").slice(0, 60); }

  function rolMatni() {
    return "<div class='ks-rol'><b>" + t("rol_sar") + "</b> " + t("rol_ol").replace("%R", VZ.rol) + "" +
      "<ol><li>" + t("rol_1") + " <a href='" + SAYT.discord + "' target='_blank' rel='noopener' style='color:#7fb2f0'>" + t("taklif") + "</a>.</li>" +
      "<li>" + t("rol_2") + "</li>" +
      "<li>" + t("rol_3").replace("%R", VZ.rol) + "</li></ol></div>";
  }

  function yoriqnoma(ok) {
    var o = el("div", { "class": "ks-qadam", role: "dialog", "aria-label": t("vz_topsh") });
    var n = DARS ? DARS.post : "vazifalar";
    o.innerHTML = "<div>" +
      (ok ? "<div class='ks-ok'>" + t("saqlandi") + " <b>" + ok + "</b><br>" + t("yuklab_papka") + "</div>" : "") +
      "<h3>" + t("qanday") + "</h3><ol>" +
      "<li>" + t("q1") + "</li>" +
      "<li>" + t("q2") + "</li>" +
      "<li>" + t("q3").replace("%F", VZ.forum).replace("%N", n) + "</li>" +
      "<li>" + t("q4") + "</li></ol>" +
      rolMatni() +
      "<div class='ks-tg'><button data-yop='1'>" + t("yopish") + "</button><a class='ks-asosiy' href='" + SAYT.discord + "' target='_blank' rel='noopener'>" + t("dc_och") + "</a></div></div>";
    o.addEventListener("click", function (e) {
      if (e.target === o || (e.target.getAttribute && e.target.getAttribute("data-yop"))) { o.remove(); }
    });
    document.body.appendChild(o);
  }

  function ismSora(keyin) {
    var o = el("div", { "class": "ks-qadam", role: "dialog", "aria-label": t("ism_sar") });
    o.innerHTML = "<div><h3>" + t("ism_sar") + "</h3>" +
      "<div style='font-size:14px;color:#b9bcc2'>" + t("ism_izoh") + "</div>" +
      "<input type='text' maxlength='60' placeholder='" + t("ism_ph") + "' value='" + ismOl().replace(/'/g, "&#39;") + "'>" +
      "<div class='ks-tg'><button data-yop='1'>" + t("bekor") + "</button><button class='ks-kok' data-ok='1'>" + t("davom") + "</button></div></div>";
    var inp = o.querySelector("input");
    function ok() { var v = inp.value.trim(); if (v.length < 3) { inp.focus(); return; } ismSaqla(v); o.remove(); keyin(v); }
    o.addEventListener("click", function (e) {
      if (e.target === o || e.target.getAttribute("data-yop")) { o.remove(); }
      if (e.target.getAttribute("data-ok")) { ok(); }
    });
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { ok(); } });
    document.body.appendChild(o);
    setTimeout(function () { inp.focus(); }, 30);
  }

  var h2cYuk = null;
  function h2cOl() {
    if (window.html2canvas) { return Promise.resolve(window.html2canvas); }
    if (!h2cYuk) {
      h2cYuk = new Promise(function (ok, xato) {
        var s = el("script", { src: VZ.h2c, crossorigin: "anonymous", referrerpolicy: "no-referrer" });
        s.onload = function () { ok(window.html2canvas); };
        s.onerror = function () { h2cYuk = null; xato(new Error("yuklanmadi")); };
        document.head.appendChild(s);
      });
    }
    return h2cYuk;
  }

  function sana() {
    var d = new Date(), z = function (x) { return (x < 10 ? "0" : "") + x; };
    return { kun: d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()), vaqt: z(d.getHours()) + ":" + z(d.getMinutes()) };
  }

  function rasmgaOl(blok, nomi, tugma) {
    var ism = ismOl();
    if (!ism) { ismSora(function () { rasmgaOl(blok, nomi, tugma); }); return; }
    var s = sana();
    var muhr = el("div", { "class": "ks-muhr" },
      "<span>👤 <b>" + ism.replace(/</g, "&lt;") + "</b></span><span>📘 " + darsNomi().replace(/</g, "&lt;") + " · " + nomi.replace(/</g, "&lt;") + "</span><span>🕒 " + s.kun + " " + s.vaqt + "</span>");
    var eski = tugma.textContent;
    tugma.disabled = true; tugma.textContent = t("tayyor");
    blok.insertBefore(muhr, blok.firstChild);
    var fon = getComputedStyle(document.body).backgroundColor;
    if (!fon || fon === "rgba(0, 0, 0, 0)" || fon === "transparent") { fon = "#141517"; }
    var sozlama = {
      backgroundColor: fon, scale: Math.min(2, window.devicePixelRatio || 1), useCORS: true, logging: false,
      ignoreElements: function (n) { return n.classList && (n.classList.contains("ks-rasm") || n.classList.contains("ks-rasm-joy")); }
    };
    h2cOl().then(function (h2c) {
      // birinchi urinish ba'zan shrift yuklanishi tufayli o'xshamaydi — bir marta qayta urinamiz
      return h2c(blok, sozlama).catch(function () {
        return new Promise(function (r) { setTimeout(r, 600); }).then(function () { return h2c(blok, sozlama); });
      });
    }).then(function (cv) {
      var qisqa = nomi.split(" — ")[0];
      var nom = fayl((DARS ? DARS.fayl + "_" : "") + qisqa + "_" + ism) + "_" + s.kun + ".png";
      cv.toBlob(function (b) {
        var u = URL.createObjectURL(b);
        var a = el("a", { href: u, download: nom });
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
        yoriqnoma(nom);
      }, "image/png");
    }).catch(function () {
      alert(t("xato"));
    }).then(function () {
      muhr.remove(); tugma.disabled = false; tugma.textContent = eski;
    });
  }

  function vazifaTugmalari() {
    if (!darsRaqam) { return; }
    var st = el("style", { "data-ks": "2" }); st.textContent = vzCss; document.head.appendChild(st);
    var bloklar = [];
    [].forEach.call(document.querySelectorAll(SAYT.blok.sel), function (lab) {
      var teg = lab.querySelector(SAYT.blok.teg), sar = lab.querySelector(SAYT.blok.sarl);
      var nomi = ((teg ? teg.textContent.trim() : t("tajriba")) + (sar ? " — " + sar.textContent.trim() : ""));
      bloklar.push({ blok: lab, nomi: nomi, joy: lab.querySelector(SAYT.blok.joy) });
    });
    [].forEach.call(document.querySelectorAll(SAYT.testSel), function (test) {
      var tn = test.getAttribute("data-toc");
      bloklar.push({ blok: test, nomi: tn || t("test_nat"), joy: null });
    });
    bloklar.forEach(function (b) {
      var tb = el("button", { type: "button", "class": "ks-rasm", title: t("rasm_title") }, t("rasm_btn"));
      tb.addEventListener("click", function () { rasmgaOl(b.blok, b.nomi, tb); });
      if (b.joy) { b.joy.style.display = "flex"; b.joy.style.alignItems = "center"; b.joy.style.gap = "10px"; b.joy.appendChild(tb); }
      else { var j = el("div", { "class": "ks-rasm-joy" }); j.appendChild(tb); b.blok.appendChild(j); }
    });
  }

  function qur() {
    if (!ruxsat) {
      var w = el("div", { "class": "ks-ogoh" },
        "<div>" + t("ogoh") + " " + SAYT.muallif + "<br><br>" + t("asl") + ": <a href='" + SAYT.asl + "'>" + SAYT.asl + "</a></div>");
      document.body.appendChild(w);
      return;
    }
    document.body.appendChild(el("div", { "class": "ks-suv", "aria-hidden": "true" }));

    if (!ichki) { // bosh sahifa (index.html) o'z tugmalariga ega — faqat til tanlash
      if ((SAYT.tillar || []).length < 2) { return; }
      var tp = el("nav", { "class": "ks-panel", "aria-label": t("til") });
      var th = "<span class='ks-til'>";
      [["uz", "UZ"], ["en", "EN"], ["ru", "RU"], ["zh", "中文"]].forEach(function (x) {
        th += "<a href='" + tilManzil(x[0]) + "' hreflang='" + x[0] + "'" + (x[0] === TIL ? " aria-current='true'" : "") + ">" + x[1] + "</a>";
      });
      tp.innerHTML = th + "</span>";
      document.body.appendChild(tp);
      return;
    }

    var p = el("nav", { "class": "ks-panel", "aria-label": t("panel") });
    var vid = DARS && SAYT.videolar[DARS.kalit];
    var h = "";
    var TB = { uz: "UZ", en: "EN", ru: "RU", zh: "中文" };
    if ((SAYT.tillar || []).length > 1) {
      h += "<span class='ks-til' role='group' aria-label='" + t("til") + "'>";
      SAYT.tillar.forEach(function (L) { h += "<a href='" + tilManzil(L) + "' hreflang='" + L + "'" + (L === TIL ? " aria-current='true'" : "") + ">" + TB[L] + "</a>"; });
      h += "</span>";
    }
    if (darsRaqam && SAYT.dasturTil !== false) {
      var DT = dasturTili();
      h += "<span class='ks-til ks-dt' role='group' title='" + t("dt_izoh") + "' aria-label='" + t("dt_izoh") + "'><span class='ks-dt-l'>🖥 " + t("dt") + "</span>" +
        "<a href='#' data-dt='en'" + (DT === "en" ? " aria-current='true'" : "") + ">EN</a><a href='#' data-dt='ru'" + (DT === "ru" ? " aria-current='true'" : "") + ">RU</a></span>";
    }
    if (vid) { h += "<a href='#' class='ks-yt' data-video='" + vid + "'>▶ " + t("video_dars") + "</a>"; }
    if (darsRaqam) { h += "<a href='#' class='ks-vz' style='background:#5865f2;border-color:#5865f2'>" + t("vz_btn") + "</a>"; }
    // PDF: ../pdf/<m|a|l><NN>.pdf (_pdf/pdf_qurish.py yaratadi)
    var pdfIldiz = ildiz + (TIL !== "uz" ? "../" : "");  // PDF faqat o‘zbekcha: til sahifalarida asosiy pdf/ papkaga
    var pdfId = DARS ? (DARS.kalit.charAt(0) + ("0" + DARS.raqam).slice(-2)) : "";
    var PDF_IK = "<svg viewBox='0 0 24 24' width='15' height='15' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6'/></svg>";
    var YUK_IK = "<svg viewBox='0 0 24 24' width='15' height='15' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M12 4v11M7 10l5 5 5-5M5 20h14'/></svg>";
    if (pdfId) {
      h += "<a class='ks-pdf' href='" + pdfIldiz + "pdf/" + pdfId + ".pdf' target='_blank' rel='noopener' title='PDF ko‘rish'>" + PDF_IK + " PDF</a>";
      h += "<a class='ks-pdf' href='" + pdfIldiz + "pdf/" + pdfId + ".pdf' download title='PDF yuklab olish' aria-label='PDF yuklab olish'>" + YUK_IK + "</a>";
    }
    h += "<a href='" + ildiz + "index.html'>" + t("kurs") + "</a>";
    h += "<a href='" + SAYT.youtube + "' target='_blank' rel='noopener'>YouTube</a>";
    h += "<a href='" + SAYT.telegram + "' target='_blank' rel='noopener'>Telegram</a>";
    if (SAYT.discord) { h += "<a href='" + SAYT.discord + "' target='_blank' rel='noopener'>Discord</a>"; }
    h += "<a href='" + SAYT.ilmiy + "' target='_blank' rel='noopener'>" + t("muallif") + "</a>";
    h += "<a href='#' class='ks-tog' title='" + t("yigish") + "' aria-label='" + t("yigish") + "'>⋯</a>";
    p.innerHTML = h;
    if (pdfId && window.fetch) {
      fetch(pdfIldiz + "pdf/" + pdfId + ".pdf", { method: "HEAD" }).then(function (r) { if (!r.ok) { throw 0; } })
        .catch(function () { [].forEach.call(p.querySelectorAll(".ks-pdf"), function (x) { x.remove(); }); });
    }
    p.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a) { return; }
      if (a.getAttribute("data-video")) { e.preventDefault(); videoOyna(a.getAttribute("data-video")); }
      if (a.classList.contains("ks-vz")) { e.preventDefault(); yoriqnoma(""); }
      if (a.getAttribute("data-dt")) {
        e.preventDefault();
        try { localStorage.setItem("ks-dt", a.getAttribute("data-dt")); } catch (x) { }
        location.reload();
      }
      if (a.classList.contains("ks-tog")) {
        e.preventDefault();
        p.classList.toggle("ks-yopiq");
        try { localStorage.setItem("ks-yopiq", p.classList.contains("ks-yopiq") ? "1" : ""); } catch (x) { }
      }
    });
    try { if (localStorage.getItem("ks-yopiq")) { p.classList.add("ks-yopiq"); } } catch (x) { }
    document.body.appendChild(p);
    // Sahifaning o'z "yuqoriga" (↑) tugmasi va boshqa o'ng-past suzuvchi tugmalar panel ostida qolmasin:
    // ularni panel balandligi qadar yuqoriga ko'taramiz (panel yig'ilganda/yoyilganda ham kuzatiladi).
    try {
      var ust = document.createElement("style");
      ust.textContent = ".to-top,#toTop,.back-to-top,.scroll-top{bottom:calc(var(--ks-ph,48px) + 24px)!important}";
      document.head.appendChild(ust);
      var balandlik = function () { document.documentElement.style.setProperty("--ks-ph", Math.ceil(p.getBoundingClientRect().height) + "px"); };
      balandlik();
      if (window.ResizeObserver) { new ResizeObserver(balandlik).observe(p); } else { window.addEventListener("resize", balandlik); }
    } catch (x) { }
    try { vazifaTugmalari(); } catch (x) { }
    if (darsRaqam && SAYT.dasturTil !== false && dasturTili() === "ru") { dasturRu(); }
  }

  // ===== 7. Dastur interfeysi tili: darslardagi menyu/tugma nomlari EN yoki RU (rasmiy Microsoft atamalari) =====
  function dasturTili() { try { return localStorage.getItem("ks-dt") === "ru" ? "ru" : "en"; } catch (x) { return "en"; } }

  function dasturRu() {
    var s = el("script", { src: ildiz + (TIL !== "uz" ? "../" : "") + "dastur-ru.js" });
    s.onload = function () {
      var L = window.KS_DASTUR_RU;
      if (!L) { return; }
      var kalit = Object.keys(L).sort(function (a, b) { return b.length - a.length; });
      var qoch = function (x) { return x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); };
      var re = new RegExp("(^|[^A-Za-z0-9_])(" + kalit.map(qoch).join("|") + ")(?![A-Za-z0-9_])", "g");
      var tegma = /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|KBD|CODE|SAMP|NOSCRIPT)$/;
      var MAHSULOT = /\b(?:Adobe\s+)?(?:After Effects|Premiere Pro|Media Encoder|Photoshop|Illustrator|InDesign|Animate|Lightroom|Audition|Character Animator|Substance Painter|CorelDRAW|Corel PHOTO-PAINT|Blender|Autodesk Maya|Maya|3ds Max|Cinema 4D|Unity|Unreal Engine|DaVinci Resolve|Microsoft (?:Word|Excel|PowerPoint|Edge|Teams|Outlook)|Visual Studio Code|Google (?:Chrome|Docs|Drive|Sheets|Slides|Meet)|Windows (?:Explorer|Defender|Security))\b/g;
      var qilingan = new WeakSet();
      function tugun(n) {
        if (qilingan.has(n)) { return; }
        var ota = n.parentNode;
        while (ota && ota !== document.body) {
          if (tegma.test(ota.nodeName) || (ota.classList && (ota.classList.contains("ks-panel") || ota.classList.contains("ks-qadam"))) || (ota.hasAttribute && ota.hasAttribute("data-keys")) || ota.isContentEditable) { return; }
          ota = ota.parentNode;
        }
        var v = n.nodeValue;
        if (!/[A-Za-z]{2}/.test(v)) { return; }
        // Dastur (mahsulot) nomlari hech qachon tarjima qilinmaydi: "After Effects" -> "After Эффекты" bo'lmasin
        var asr = [];
        var vq = v.replace(MAHSULOT, function (m) { asr.push(m); return "\u0001" + (asr.length - 1) + "\u0002"; });
        var y = vq.replace(re, function (m, a, k, o, str) {
          // uzun gap boshidagi bitta so'zni (masalan, "Open the file") almashtirmaymiz
          if (k.indexOf(" ") < 0 && str.length > 40 && /(^|[.!?]\s*)$/.test(str.slice(0, o + a.length))) { return m; }
          return a + L[k];
        }).replace(/\u0001(\d+)\u0002/g, function (m, i) { return asr[+i]; });
        qilingan.add(n);
        if (y !== v) { n.nodeValue = y; }
      }
      function yur(root) {
        var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
        var r = []; while ((n = w.nextNode())) { r.push(n); }
        r.forEach(tugun);
      }
      yur(document.body);
      // dars ichida keyin chiziladigan qismlar (testlar, simulyatorlar) uchun
      new MutationObserver(function (ms) {
        ms.forEach(function (m) {
          if (m.type === "characterData") { qilingan.delete(m.target); tugun(m.target); }
          [].forEach.call(m.addedNodes || [], function (x) { if (x.nodeType === 3) { tugun(x); } else if (x.nodeType === 1) { yur(x); } });
        });
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    };
    document.head.appendChild(s);
  }

  // ===== Til tanlovini eslab qolish =====
  // Tanlangan til saqlanadi; kursning bosh sahifasiga tashqaridan (boshqa saytdan yoki to'g'ridan-to'g'ri) kirilganda o'sha tilga o'tkaziladi.
  var TIL_KALIT = "eduhakimov:til";
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[hreflang]") : null;
    if (a) { try { localStorage.setItem(TIL_KALIT, a.getAttribute("hreflang")); } catch (x) { } }
  }, true);
  (function () {
    var saqlangan = null; try { saqlangan = localStorage.getItem(TIL_KALIT); } catch (x) { }
    var ichkidan = document.referrer && document.referrer.indexOf(location.origin) === 0;
    if (!ichki && saqlangan && saqlangan !== TIL && (SAYT.tillar || []).indexOf(saqlangan) >= 0 && !ichkidan) {
      location.replace(tilManzil(saqlangan));
    }
  })();

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", qur); } else { qur(); }
})();
