/* ===ASBOBLAR=== dars asboblari: taqdimot rejimi, to'liq ekran, tema, ekran pardasi, slaydlar ro'yxati, qisqa tugmalar (uz/en/ru/zh)
 * (c) 2026 Hakimov Bahtiyorjon Muzaffar o'g'li. Manba: savodxonlik-qurish/dars-asboblari.js — bitta umumiy skript, hamma kurslar uchun.
 * Faqat ikkitadan ko'p bo'limli (section.sec) dars sahifalarida ishlaydi. O'z asboblari bor sahifada (#presBtn, savodxonlik) ishlamaydi.
 */
(function () {
  "use strict";
  if (window.__daAsbob) { return; } window.__daAsbob = 1;

  var L = (document.documentElement.lang || "uz").slice(0, 2).toLowerCase();
  var LUG = {
    uz: { taq: "Taqdimot rejimi (P)", full: "To‘liq ekran (F)", tema: "Yorug‘ / qorong‘i (T)", parda: "Ekranni yopish (B)", yordam: "Qisqa tugmalar (?)",
      old: "Oldingi slayd (←)", kel: "Keyingi slayd (→)", royxat: "Slaydlar ro‘yxati (G)", chiq: "Taqdimotdan chiqish (Esc)", katta: "Shriftni kattalashtirish (+)", kichik: "Shriftni kichraytirish (−)",
      slayd: "Slayd", kelDars: "Keyingi dars", pardaM: "Ekran vaqtincha yopilgan. Davom etish uchun istalgan tugmani bosing yoki ekranga teging.",
      yopish: "Yopish", qisqa: "Qisqa tugmalar", bolimlar: "Bo‘limlar",
      q: [["← →", "Oldingi / keyingi bo‘lim (taqdimotda — slayd)"], ["PgUp PgDn", "Oldingi / keyingi slayd (pult)"], ["Home End", "Birinchi / oxirgi slayd"], ["P", "Taqdimot rejimi"], ["F", "To‘liq ekran"], ["T", "Yorug‘ / qorong‘i tema"], ["B", "Ekranni yopish (parda)"], ["G", "Slaydlar ro‘yxati"], ["+ −", "Shrift o‘lchami (taqdimotda)"], ["Esc", "Oynani yopish / taqdimotdan chiqish"], ["?", "Shu yordam oynasi"]] },
    en: { taq: "Presentation mode (P)", full: "Full screen (F)", tema: "Light / dark (T)", parda: "Blank screen (B)", yordam: "Keyboard shortcuts (?)",
      old: "Previous slide (←)", kel: "Next slide (→)", royxat: "Slide list (G)", chiq: "Exit presentation (Esc)", katta: "Larger text (+)", kichik: "Smaller text (−)",
      slayd: "Slide", kelDars: "Next lesson", pardaM: "The screen is blanked. Press any key or tap the screen to continue.",
      yopish: "Close", qisqa: "Keyboard shortcuts", bolimlar: "Sections",
      q: [["← →", "Previous / next section (slide in presentation)"], ["PgUp PgDn", "Previous / next slide (clicker)"], ["Home End", "First / last slide"], ["P", "Presentation mode"], ["F", "Full screen"], ["T", "Light / dark theme"], ["B", "Blank screen"], ["G", "Slide list"], ["+ −", "Text size (in presentation)"], ["Esc", "Close window / exit presentation"], ["?", "This help window"]] },
    ru: { taq: "Режим презентации (P)", full: "Полный экран (F)", tema: "Светлая / тёмная (T)", parda: "Затемнить экран (B)", yordam: "Горячие клавиши (?)",
      old: "Предыдущий слайд (←)", kel: "Следующий слайд (→)", royxat: "Список слайдов (G)", chiq: "Выйти из презентации (Esc)", katta: "Крупнее текст (+)", kichik: "Мельче текст (−)",
      slayd: "Слайд", kelDars: "Следующий урок", pardaM: "Экран временно затемнён. Нажмите любую клавишу или коснитесь экрана, чтобы продолжить.",
      yopish: "Закрыть", qisqa: "Горячие клавиши", bolimlar: "Разделы",
      q: [["← →", "Предыдущий / следующий раздел (в презентации — слайд)"], ["PgUp PgDn", "Предыдущий / следующий слайд (пульт)"], ["Home End", "Первый / последний слайд"], ["P", "Режим презентации"], ["F", "Полный экран"], ["T", "Светлая / тёмная тема"], ["B", "Затемнить экран"], ["G", "Список слайдов"], ["+ −", "Размер текста (в презентации)"], ["Esc", "Закрыть окно / выйти из презентации"], ["?", "Это окно справки"]] },
    zh: { taq: "演示模式 (P)", full: "全屏 (F)", tema: "浅色 / 深色 (T)", parda: "黑屏 (B)", yordam: "快捷键 (?)",
      old: "上一张 (←)", kel: "下一张 (→)", royxat: "幻灯片列表 (G)", chiq: "退出演示 (Esc)", katta: "放大文字 (+)", kichik: "缩小文字 (−)",
      slayd: "幻灯片", kelDars: "下一课", pardaM: "屏幕已暂时遮挡。按任意键或轻触屏幕继续。",
      yopish: "关闭", qisqa: "快捷键", bolimlar: "章节",
      q: [["← →", "上一节 / 下一节（演示时为幻灯片）"], ["PgUp PgDn", "上一张 / 下一张（翻页笔）"], ["Home End", "第一张 / 最后一张"], ["P", "演示模式"], ["F", "全屏"], ["T", "浅色 / 深色主题"], ["B", "黑屏"], ["G", "幻灯片列表"], ["+ −", "文字大小（演示时）"], ["Esc", "关闭窗口 / 退出演示"], ["?", "本帮助窗口"]] }
  };
  var T = LUG[L] || LUG.uz;

  function svg(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; }
  var IK = {
    taq: svg('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8M10 8.5v4l3.5-2z"/>'),
    full: svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
    fullYop: svg('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),
    tema: svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
    parda: svg('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 4l18 16"/>'),
    yordam: svg('<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'),
    old: svg('<path d="m15 6-6 6 6 6"/>'),
    kel: svg('<path d="m9 6 6 6-6 6"/>'),
    royxat: svg('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
    chiq: svg('<path d="M18 6 6 18M6 6l12 12"/>'),
    katta: svg('<path d="M4 18 9 6l5 12M5.8 14h6.4M17 8v6M14 11h6"/>'),
    kichik: svg('<path d="M4 18 9 6l5 12M5.8 14h6.4M14 11h6"/>')
  };

  var CSS =
    ".da-btn{position:relative}.da-btn svg{width:18px;height:18px}" +
    "@media (max-width:640px){.topbar .da-yor,.topbar .da-fs{display:none}}" +
    ".topbar.da-tb>.icon-btn,.topbar.da-tb .actions>*{flex-shrink:0}.topbar.da-tb .brand{min-width:0;overflow:hidden}.topbar.da-tb .brand>span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}" +
    ".da-suz{position:fixed;top:12px;right:12px;z-index:70;display:flex;gap:6px}" +
    ".da-suz .da-btn{width:38px;height:38px;border-radius:11px;border:1px solid rgba(127,127,127,.35);background:rgba(20,22,30,.78);color:#fff;display:grid;place-items:center;cursor:pointer}" +
    "html.da-taq{font-size:calc(100% * var(--da-k,1.15));scroll-padding-top:0}" +
    "body.da-taq .topbar,body.da-taq .toc,body.da-taq .scrim,body.da-taq .ks-panel,body.da-taq .to-top,body.da-taq .da-suz{display:none!important}" +
    "body.da-taq .da-qobiq{display:block!important;max-width:none!important;padding:0!important;margin:0!important;grid-template-columns:1fr!important}" +
    "body.da-taq .da-asos{max-width:min(1240px,94vw)!important;margin:0 auto!important;padding:0!important;font-size:1.05rem}" +
    "body.da-taq .da-asos>:not(.da-slayd):not(.da-ota){display:none!important}" +
    "body.da-taq .da-slayd:not(.da-joriy){display:none!important}" +
    "body.da-taq .da-joriy{margin:0!important;min-height:calc(100vh - 70px);box-sizing:border-box;padding:clamp(18px,4vh,48px) 0 96px!important;animation:da-kir .28s ease both}" +
    "@keyframes da-kir{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}" +
    "@media (prefers-reduced-motion:reduce){body.da-taq .da-joriy{animation:none}}" +
    ".da-pro{position:fixed;left:0;top:0;height:3px;z-index:90;background:var(--accent,#ff6a2b);transition:width .3s;display:none}body.da-taq .da-pro{display:block}" +
    ".da-bar{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:90;display:none;align-items:center;gap:4px;padding:6px;border-radius:16px;" +
    "background:rgba(16,18,26,.86);color:#f2f3f7;border:1px solid rgba(255,255,255,.14);box-shadow:0 10px 30px rgba(0,0,0,.35);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);" +
    "font:500 13px/1.2 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;max-width:calc(100vw - 16px);transition:opacity .35s}" +
    "body.da-taq .da-bar{display:flex}.da-bar.da-tinch{opacity:.18}.da-bar.da-tinch:hover{opacity:1}" +
    ".da-bar button{flex:none;width:36px;height:36px;border:0;border-radius:11px;background:transparent;color:inherit;display:grid;place-items:center;cursor:pointer;padding:0}" +
    ".da-bar button:hover:not(:disabled){background:rgba(255,255,255,.12)}.da-bar button:disabled{opacity:.3;cursor:default}.da-bar button svg{width:19px;height:19px}" +
    ".da-bar .da-kel{width:auto;min-width:36px;padding:0 6px;gap:4px;display:inline-flex;align-items:center}.da-bar .da-kel span{font-weight:600;white-space:nowrap}" +
    ".da-bar .da-son{padding:0 8px;display:flex;flex-direction:column;align-items:center;min-width:64px;max-width:240px;cursor:pointer;border-radius:10px}" +
    ".da-bar .da-son:hover{background:rgba(255,255,255,.08)}.da-bar .da-son b{font-variant-numeric:tabular-nums;font-size:14px}" +
    ".da-bar .da-son small{opacity:.7;font-size:11px;max-width:220px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".da-bar .da-ch{width:1px;height:22px;background:rgba(255,255,255,.18);margin:0 3px}" +
    ".da-bar .da-mu{font-size:10.5px;opacity:.55;padding:0 6px;white-space:nowrap}" +
    "@media (max-width:640px){.da-bar .da-son small,.da-bar .da-kk,.da-bar .da-mu,.da-bar .da-ch2,.da-bar .da-kel span{display:none}.da-bar{gap:1px;padding:4px;bottom:8px}.da-bar button{width:34px;height:34px}.da-bar .da-son{min-width:48px;padding:0 4px}}" +
    ".da-oyna{position:fixed;inset:0;z-index:100;display:grid;place-items:center;padding:16px;background:rgba(0,0,0,.6);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}" +
    ".da-oyna .da-kar{position:relative;width:min(720px,100%);max-height:calc(100vh - 32px);overflow:auto;box-sizing:border-box;padding:22px 22px 18px;border-radius:18px;" +
    "background:var(--bg-2,#151821);color:var(--text,#eef0f5);border:1px solid var(--line,rgba(255,255,255,.14));box-shadow:0 20px 60px rgba(0,0,0,.5);font:15px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}" +
    ".da-oyna h3{margin:0 40px 14px 0;font-size:18px}" +
    ".da-oyna .da-x{position:absolute;top:12px;right:12px;width:34px;height:34px;border-radius:10px;border:1px solid var(--line,rgba(255,255,255,.18));background:transparent;color:inherit;display:grid;place-items:center;cursor:pointer}" +
    ".da-oyna .da-x svg{width:18px;height:18px}" +
    ".da-oyna table{width:100%;border-collapse:collapse}.da-oyna td{padding:7px 6px;border-top:1px solid var(--line,rgba(255,255,255,.1));vertical-align:top}" +
    ".da-oyna kbd{display:inline-block;min-width:22px;padding:2px 7px;margin:0 2px 2px 0;border-radius:6px;border:1px solid var(--line-2,rgba(255,255,255,.25));background:var(--surface,rgba(255,255,255,.06));font:600 12.5px/1.4 ui-monospace,Consolas,monospace;text-align:center}" +
    ".da-ry{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}" +
    ".da-ry button{display:flex;gap:10px;align-items:flex-start;text-align:left;padding:10px 12px;border-radius:12px;border:1px solid var(--line,rgba(255,255,255,.14));background:var(--surface,rgba(255,255,255,.04));color:inherit;cursor:pointer;font:inherit;font-size:14px;line-height:1.35}" +
    ".da-ry button:hover{border-color:var(--accent,#ff6a2b)}.da-ry button.da-on{border-color:var(--accent,#ff6a2b);background:rgba(255,106,43,.12)}" +
    ".da-ry button b{flex:none;min-width:24px;height:24px;border-radius:8px;display:grid;place-items:center;background:var(--surface-2,rgba(255,255,255,.1));font-size:12px}" +
    ".da-parda{position:fixed;inset:0;z-index:110;background:#000;color:rgba(255,255,255,.35);display:grid;place-items:end center;padding:0 16px 28px;font:13px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-align:center;cursor:pointer}" +
    "@media print{.da-bar,.da-pro,.da-oyna,.da-parda,.da-suz{display:none!important}}";

  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) { n.className = cls; } if (html != null) { n.innerHTML = html; } return n; }
  function tugma(cls, ik, nom) { var b = el("button", cls, IK[ik]); b.type = "button"; b.title = nom; b.setAttribute("aria-label", nom); return b; }
  function saqla(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  function ol(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  function ishga() {
    if (document.getElementById("presBtn") || document.querySelector(".da-bar")) { return; } // savodxonlik — o'z asboblari bor
    var asos = document.querySelector("main") || document.body;
    var sl = [].slice.call(asos.querySelectorAll("section.sec"));
    if (sl.length < 2) { sl = [].filter.call(asos.querySelectorAll("section"), function (s) { return s.parentNode === asos; }); }
    sl = sl.filter(function (s) { return !sl.some(function (o) { return o !== s && o.contains(s); }); });
    if (sl.length < 2) { return; }
    var hero = asos.querySelector("header.hero, .hero");
    if (hero && !sl.some(function (s) { return s.contains(hero) || hero.contains(s); }) && (hero.compareDocumentPosition(sl[0]) & 4)) { sl.unshift(hero); }

    var st = el("style"); st.setAttribute("data-da", "1"); st.textContent = CSS; document.head.appendChild(st);
    var html = document.documentElement, body = document.body;
    if (asos !== body) {
      asos.classList.add("da-asos");
      if (asos.parentNode && asos.parentNode !== body) { asos.parentNode.classList.add("da-qobiq"); }
    }
    sl.forEach(function (s) {
      s.classList.add("da-slayd");
      for (var p = s.parentNode; p && p !== asos && p !== body; p = p.parentNode) { p.classList.add("da-ota"); }
    });
    function nomi(s, i) {
      var t = s.getAttribute("data-toc") || s.getAttribute("data-title");
      if (!t) { var h = s.querySelector("h1,h2,h3"); t = h ? h.textContent : ""; }
      t = (t || "").replace(/\s+/g, " ").trim();
      return t || (T.slayd + " " + (i + 1));
    }
    var NOM = sl.map(nomi);
    var temaBtn = document.getElementById("themeBtn") || document.querySelector("[data-theme-toggle]");
    var fsBor = !!(html.requestFullscreen || html.webkitRequestFullscreen);

    // ---- sahifa asboblar paneliga tugmalar (sahifada bor narsani takrorlamaymiz) ----
    var joy = document.querySelector(".topbar .actions");
    var qutiK = joy ? null : el("div", "da-suz");
    var cls = joy ? "icon-btn da-btn" : "da-btn";
    var bTaq = tugma(cls, "taq", T.taq), bFull = fsBor ? tugma(cls + " da-fs", "full", T.full) : null, bYor = tugma(cls + " da-yor", "yordam", T.yordam);
    var qoshiladi = [bTaq, bFull, bYor].filter(Boolean);
    if (joy) {
      if (joy.parentNode && joy.parentNode.classList) { joy.parentNode.classList.add("da-tb"); }
      var oldin = temaBtn && temaBtn.parentNode === joy ? temaBtn : null;
      qoshiladi.forEach(function (b) { joy.insertBefore(b, oldin); });
    } else {
      qoshiladi.forEach(function (b) { qutiK.appendChild(b); });
      body.appendChild(qutiK);
    }

    // ---- taqdimot paneli ----
    var pro = el("div", "da-pro"); body.appendChild(pro);
    var bar = el("div", "da-bar"); bar.setAttribute("role", "toolbar"); bar.setAttribute("aria-label", T.taq.replace(/\s*\(.*\)$/, ""));
    var pOld = tugma("", "old", T.old), pKel = tugma("da-kel", "kel", T.kel);
    var son = el("div", "da-son", "<b></b><small></small>"); son.title = T.royxat; son.setAttribute("role", "button"); son.tabIndex = 0;
    var pKichik = tugma("da-kk", "kichik", T.kichik), pKatta = tugma("da-kk", "katta", T.katta);
    var pRoy = tugma("", "royxat", T.royxat), pParda = tugma("", "parda", T.parda);
    var pFull = fsBor ? tugma("", "full", T.full) : null, pTema = temaBtn ? tugma("", "tema", T.tema) : null, pChiq = tugma("", "chiq", T.chiq);
    [pOld, son, pKel, el("span", "da-ch"), pKichik, pKatta, el("span", "da-ch da-ch2"), pRoy, pParda, pFull, pTema, pChiq, el("span", "da-mu", "© Hakimov B.M.")]
      .forEach(function (x) { if (x) { bar.appendChild(x); } });
    body.appendChild(bar);

    var keyingi = document.querySelector(".pager a.next, a.next[href], .lnav + .lnav, a[rel=next]");
    var joriy = 0, taq = false, k = parseFloat(ol("da-k")) || 1.15;
    function kQoy(v) { k = Math.max(0.8, Math.min(1.9, Math.round(v * 100) / 100)); html.style.setProperty("--da-k", k); saqla("da-k", String(k)); }
    kQoy(k);

    function tepaga() { try { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); } catch (e) { window.scrollTo(0, 0); } }
    function qaytaChiz() { try { window.dispatchEvent(new Event("resize")); } catch (e) { } }
    function korsat(i, yon) {
      i = Math.max(0, Math.min(sl.length - 1, i));
      sl[joriy].classList.remove("da-joriy");
      joriy = i;
      sl[i].classList.add("da-joriy");
      son.querySelector("b").textContent = (i + 1) + " / " + sl.length;
      son.querySelector("small").textContent = NOM[i];
      pOld.disabled = i === 0;
      var oxir = i === sl.length - 1;
      if (oxir && keyingi) { pKel.disabled = false; pKel.title = T.kelDars; pKel.innerHTML = "<span>" + T.kelDars + "</span>" + IK.kel; }
      else { pKel.disabled = oxir; pKel.title = T.kel; pKel.innerHTML = IK.kel; }
      pro.style.width = ((i + 1) / sl.length * 100) + "%";
      if (yon !== false) { tepaga(); }
      requestAnimationFrame(qaytaChiz);
      uygot();
    }
    function korinadigan() {
      var eng = 0;
      sl.forEach(function (s, i) { if (s.getBoundingClientRect().top <= 120) { eng = i; } });
      return eng;
    }
    function kir(i) {
      if (taq) { return; }
      var bosh = i == null ? korinadigan() : i;
      taq = true; html.classList.add("da-taq"); body.classList.add("da-taq");
      sl.forEach(function (s) { s.classList.remove("da-joriy"); });
      joriy = bosh; korsat(bosh);
    }
    function chiq() {
      if (!taq) { return; }
      taq = false; html.classList.remove("da-taq"); body.classList.remove("da-taq");
      sl[joriy].classList.remove("da-joriy");
      oynaYop();
      requestAnimationFrame(function () { qaytaChiz(); try { sl[joriy].scrollIntoView({ block: "start", behavior: "instant" }); } catch (e) { sl[joriy].scrollIntoView(); } });
    }
    function almashtir() { if (taq) { chiq(); } else { kir(); } }
    function keyingiSlayd() {
      if (joriy < sl.length - 1) { korsat(joriy + 1); }
    }
    function oldingiSlayd() { if (joriy > 0) { korsat(joriy - 1); } }

    // To'liq ekran
    function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
    function fullAlmash() {
      if (!fsBor) { return; }
      if (!fsEl()) { var r = (html.requestFullscreen || html.webkitRequestFullscreen).call(html); if (r && r.catch) { r.catch(function () { }); } }
      else { (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
    }
    function fsYangila() { var on = !!fsEl(); [bFull, pFull].forEach(function (b) { if (b) { b.innerHTML = on ? IK.fullYop : IK.full; b.setAttribute("aria-pressed", on ? "true" : "false"); } }); }
    document.addEventListener("fullscreenchange", fsYangila); document.addEventListener("webkitfullscreenchange", fsYangila);

    function tema() { if (temaBtn) { temaBtn.click(); requestAnimationFrame(qaytaChiz); } }

    // Oynalar: yordam, slaydlar ro'yxati, parda
    var oyna = null;
    function oynaYop() { if (oyna) { oyna.remove(); oyna = null; } }
    function oynaOch(sarl, ichi) {
      oynaYop();
      oyna = el("div", "da-oyna"); oyna.setAttribute("role", "dialog"); oyna.setAttribute("aria-modal", "true"); oyna.setAttribute("aria-label", sarl);
      var kar = el("div", "da-kar", "<h3>" + sarl + "</h3>"); var x = tugma("da-x", "chiq", T.yopish);
      x.onclick = oynaYop; kar.appendChild(x); kar.appendChild(ichi); oyna.appendChild(kar);
      oyna.addEventListener("click", function (e) { if (e.target === oyna) { oynaYop(); } });
      body.appendChild(oyna); x.focus();
    }
    function yordam() {
      var t = el("table");
      T.q.forEach(function (r) { var tr = el("tr"); tr.innerHTML = "<td>" + r[0].split(" ").map(function (z) { return "<kbd>" + z + "</kbd>"; }).join(" ") + "</td><td>" + r[1] + "</td>"; t.appendChild(tr); });
      oynaOch(T.qisqa, t);
    }
    function royxat() {
      var g = el("div", "da-ry");
      var on = taq ? joriy : korinadigan();
      NOM.forEach(function (n, i) {
        var b = el("button", i === on ? "da-on" : ""); b.type = "button";
        b.innerHTML = "<b>" + (i + 1) + "</b><span></span>"; b.querySelector("span").textContent = n;
        b.onclick = function () { oynaYop(); if (taq) { korsat(i); } else { kir(i); } };
        g.appendChild(b);
      });
      oynaOch(T.bolimlar, g);
      var a = g.querySelector(".da-on"); if (a) { a.focus(); }
    }
    var parda = null;
    function pardaAlmash() {
      if (parda) { parda.remove(); parda = null; return; }
      parda = el("div", "da-parda"); parda.textContent = T.pardaM; parda.setAttribute("role", "button");
      parda.addEventListener("click", pardaAlmash);
      body.appendChild(parda);
    }

    // Tugmalar
    bTaq.onclick = function () { kir(); };
    if (bFull) { bFull.onclick = fullAlmash; }
    bYor.onclick = yordam;
    pOld.onclick = oldingiSlayd;
    pKel.onclick = function () {
      if (joriy === sl.length - 1 && keyingi) { try { sessionStorage.setItem("da-taq", "1"); } catch (e) { } location.href = keyingi.href; return; }
      keyingiSlayd();
    };
    son.onclick = royxat; son.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); royxat(); } };
    pRoy.onclick = royxat; pParda.onclick = pardaAlmash; pChiq.onclick = chiq;
    pKatta.onclick = function () { kQoy(k + 0.1); qaytaChiz(); };
    pKichik.onclick = function () { kQoy(k - 0.1); qaytaChiz(); };
    if (pFull) { pFull.onclick = fullAlmash; }
    if (pTema) { pTema.onclick = tema; }

    // Panel tinch turganda xiralashadi
    var tT = null;
    function uygot() { bar.classList.remove("da-tinch"); clearTimeout(tT); tT = setTimeout(function () { if (taq && !bar.matches(":hover")) { bar.classList.add("da-tinch"); } }, 3000); }
    document.addEventListener("mousemove", function () { if (taq) { uygot(); } }, { passive: true });

    // Ichki havolalar (#bo'lim) taqdimotda shu slaydni ochadi
    function hashGa() {
      if (!taq || !location.hash) { return; }
      var t = null; try { t = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { }
      if (!t) { return; }
      for (var i = 0; i < sl.length; i++) { if (sl[i] === t || sl[i].contains(t)) { if (i !== joriy) { korsat(i, false); } t.scrollIntoView && t.scrollIntoView(); return; } }
    }
    window.addEventListener("hashchange", hashGa);

    // Klaviatura
    function maydon(n) {
      if (!n || n.nodeType !== 1) { return false; }
      return /^(input|textarea|select)$/i.test(n.tagName) || n.isContentEditable || !!(n.closest && n.closest("[contenteditable=''],[contenteditable=true],[data-keys],[role=slider],[role=textbox],.CodeMirror,.cm-editor,.monaco-editor"));
    }
    document.addEventListener("keydown", function (e) {
      if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || e.isComposing) { return; }
      if (parda) { e.preventDefault(); pardaAlmash(); return; }
      var key = e.key;
      if (oyna) { if (key === "Escape") { e.preventDefault(); oynaYop(); } return; }
      if (maydon(e.target)) { return; }
      if (document.querySelector(".ks-ogoh, .ks-video, .ks-oyna, [class*='ks-modal']")) { return; }
      var kk = key.length === 1 ? key.toLowerCase() : key;
      var ish = true;
      if (taq) {
        if (key === "ArrowRight" || key === "PageDown") { keyingiSlayd(); }
        else if (key === "ArrowLeft" || key === "PageUp") { oldingiSlayd(); }
        else if (key === "Home") { korsat(0); }
        else if (key === "End") { korsat(sl.length - 1); }
        else if (key === "Escape") { chiq(); }
        else if (kk === "+" || kk === "=") { kQoy(k + 0.1); qaytaChiz(); }
        else if (kk === "-" || kk === "_") { kQoy(k - 0.1); qaytaChiz(); }
        else { ish = false; }
      } else {
        if (key === "ArrowRight" || key === "ArrowLeft") {
          var i = korinadigan() + (key === "ArrowRight" ? 1 : -1);
          if (key === "ArrowLeft" && sl[korinadigan()].getBoundingClientRect().top < -40) { i += 1; }
          i = Math.max(0, Math.min(sl.length - 1, i));
          sl[i].scrollIntoView({ block: "start", behavior: "smooth" });
        } else { ish = false; }
      }
      if (!ish) {
        ish = true;
        if (kk === "p" || kk === "з" ) { almashtir(); }
        else if (kk === "f" || kk === "а") { fullAlmash(); }
        else if ((kk === "t" || kk === "е") && temaBtn) { tema(); }
        else if (kk === "b" || kk === "и") { pardaAlmash(); }
        else if (kk === "g" || kk === "п") { royxat(); }
        else if (kk === "?" || (kk === "/" && e.shiftKey)) { yordam(); }
        else { ish = false; }
      }
      if (ish) { e.preventDefault(); if (taq) { uygot(); } }
    });

    // Sensorli ekran: taqdimotda chapga/o'ngga surish
    var tx = null, ty = 0;
    document.addEventListener("touchstart", function (e) {
      if (!taq || e.touches.length !== 1 || (e.target.closest && e.target.closest("canvas,input,textarea,select,.widget,.stage,[draggable=true],.da-bar"))) { tx = null; return; }
      tx = e.touches[0].clientX; ty = e.touches[0].clientY;
    }, { passive: true });
    document.addEventListener("touchend", function (e) {
      if (tx == null || !taq) { return; }
      var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; tx = null;
      if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy)) { if (dx < 0) { keyingiSlayd(); } else { oldingiSlayd(); } }
    }, { passive: true });

    // Oldingi darsdan "Keyingi dars" bilan kelinsa — taqdimot davom etadi
    var davom = null; try { davom = sessionStorage.getItem("da-taq"); sessionStorage.removeItem("da-taq"); } catch (e) { }
    if (davom === "1") { kir(0); }
  }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", ishga); } else { ishga(); }
})();
/* ===ASBOBLAR_OXIRI=== */
