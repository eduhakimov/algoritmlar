/* ===== ikon.js — emojisiz interfeys: emoji va :ik-nom: belgilarini SVG ikonkalarga aylantiradi =====
 * Qoida: saytda emoji ishlatilmaydi. Muallif matnda :ik-nom: yozadi; eski emoji ham shu yerda ikonkaga almashtiriladi.
 * Tahrirlanadigan joylar (textarea, input, kod muharriri qatlami) va <script>/<style> ichiga tegilmaydi.
 * Ikonkalar: 24×24, chiziqli (stroke), rangi matn rangidan (currentColor). Python — rasmiy logotip (Simple Icons, CC0).
 */
(function () {
  "use strict";
  if (window.__ikonJs) { return; } window.__ikonJs = 1;
  var C = "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z";
  var I = {
    tekshir: "M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7.5 15h9",
    yechim: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z",
    xato: "M9 7a3 3 0 0 1 6 0M8 9h8a1 1 0 0 1 1 1v3a5 5 0 0 1-10 0v-3a1 1 0 0 1 1-1zM12 9v9M3 13h4M17 13h4M4 8l3 2M20 8l-3 2M4 19l3-2M20 19l-3-2",
    maqsad: C + "M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10zM12 11a1 1 0 1 0 0 2a1 1 0 1 0 0-2z",
    kubok: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4",
    ok: C + "M8 12l3 3 5-6",
    yoq: C + "M9 9l6 6M15 9l-6 6",
    ogoh: "M12 3 2 20h20zM12 10v4M12 17h.01",
    taqiq: C + "M5.6 5.6l12.8 12.8",
    grafik: "M4 20h16M7 16v-5M12 16V6M17 16v-8",
    asbob: "M3 9h18v10H3zM8 9V6a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M3 13h18M10 13v2h4v-2",
    telefon: "M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2",
    talaba: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v5",
    kalit: "M7.5 14a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7zM10 15.5 20 5.5M16 9.5l2 2M18 7.5l2 2",
    toj: "M3 19h18M4 16 3 7l5 4 4-6 4 6 5-4-1 9z",
    savat: "M3 4h2l2.5 11h11L21 7H6.5M9 19.5h.01M17 19.5h.01",
    papka: "M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z",
    tabrik: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z",
    bino: "M3 21h18M4 10h16M12 3l9 5H3zM6 10v8M10 10v8M14 10v8M18 10v8",
    royxat: "M9 3h6v3H9zM7 4.5H5V21h14V4.5h-2M8 11h8M8 15h6",
    yuborish: "M21 3 10 14M21 3l-7 18-4-7-7-4z",
    vaqt: "M12 8a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13zM12 11v3.5l2 1.5M10 2h4M12 2v3",
    kutish: "M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9",
    kamera: "M3 8a1 1 0 0 1 1-1h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM12 10a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z",
    robot: "M5 8h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM12 4v4M12 3.5h.01M9 13v1M15 13v1M2 12v3M22 12v3",
    tez: "M13 2 4 14h7l-1 8 9-12h-7z",
    qadam: "M4 6h.01M4 12h.01M4 18h.01M8 6h12M8 12h12M8 18h12",
    kitob: "M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z",
    mikrofon: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3M8 21h8",
    qidiruv: "M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13zM15.5 15.5 21 21",
    oyin: "M6 7h12a4 4 0 0 1 4 4v3a3 3 0 0 1-5.4 1.8L15 14H9l-1.6 1.8A3 3 0 0 1 2 14v-3a4 4 0 0 1 4-4zM7 10v3M5.5 11.5h3M15 11h.01M18 12h.01",
    miya: "M12 5a3 3 0 0 0-5.5-1.5A3 3 0 0 0 4 8a3 3 0 0 0 0 5 3 3 0 0 0 2.5 4.5A3 3 0 0 0 12 19zM12 5a3 3 0 0 1 5.5-1.5A3 3 0 0 1 20 8a3 3 0 0 1 0 5 3 3 0 0 1-2.5 4.5A3 3 0 0 1 12 19M12 5v14",
    globus: C + "M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18",
    pazl: "M4 8h3.5a2 2 0 1 1 4 0H15v3.5a2 2 0 1 1 0 4V19H4z",
    quti: "M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10",
    qalqon: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
    qulf: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
    "qulf-ochiq": "M5 11h14v10H5zM8 11V7a4 4 0 0 1 7.5-2",
    karta: "M3 6h18v12H3zM3 10h18M7 15h4",
    tanga: C + "M12 7v10M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5",
    hujjat: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
    kod: "M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14",
    server: "M4 4h16v6H4zM4 14h16v6H4zM7 7h.01M7 17h.01",
    baza: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
    tarmoq: "M10 3h4v4h-4zM3 17h4v4H3zM17 17h4v4h-4zM12 7v5M5 17v-5h14v5",
    kompyuter: "M3 4h18v12H3zM8 20h8M12 16v4",
    noutbuk: "M5 5h14v10H5zM2 19h20l-2-4H4z",
    yulduz: "M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 3 1-6.2L3 9.7l6.2-.9z",
    olov: "M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z",
    strelka: "M4 12h16M14 6l6 6-6 6",
    sozlama: "M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1",
    odam: "M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8zM4 21a8 8 0 0 1 16 0",
    odamlar: "M9 5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7zM2 20a7 7 0 0 1 14 0M16 5.2a3.5 3.5 0 0 1 0 6.6M18 14a7 7 0 0 1 4 6",
    chat: "M4 5h16v11H9l-5 4z",
    xat: "M3 5h18v14H3zM3 6l9 7 9-7",
    kalendar: "M4 5h16v16H4zM4 10h16M8 3v4M16 3v4",
    uy: "M3 11l9-8 9 8M5 9v12h14V9M10 21v-6h4v6",
    mashina: "M5 17h14v-5l-2-5H7l-2 5zM5 12h14M7 17v2M17 17v2M8 14.5h.01M16 14.5h.01",
    joy: "M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 6.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z",
    raketa: "M12 2c3 2 5 6 5 10l-2 4H9l-2-4c0-4 2-8 5-10zM12 9a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3zM9 16l-3 4M15 16l3 4M12 17v4",
    bayroq: "M5 21V4M5 4h12l-2 4 2 4H5",
    qalam: "M4 20l1-4L16 5l3 3L8 19zM14 7l3 3",
    eslatma: "M9 3h6l-1 6 3 3H7l3-3zM12 12v9",
    qongiroq: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0",
    yurak: "M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z",
    layk: "M7 10v10H4V10zM7 10l4-7a2 2 0 0 1 3 2l-1 5h6a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17.8 20H7",
    pul: "M3 6h18v12H3zM12 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5zM6 9v.01M18 15v.01",
    saqlash: "M5 3h11l3 3v15H5zM8 3v5h7V3M8 21v-7h8v7",
    havola: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
    takror: "M4 9a8 8 0 0 1 14-3l2 2M20 4v4h-4M20 15a8 8 0 0 1-14 3l-2-2M4 20v-4h4",
    aralash: "M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3",
    kubik: "M4 4h16v16H4zM8.5 8.5h.01M15.5 15.5h.01M12 12h.01M15.5 8.5h.01M8.5 15.5h.01",
    axlat: "M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6",
    ijro: "M7 4l13 8-13 8z",
    pauza: "M7 4h3v16H7zM14 4h3v16h-3z",
    toxta: "M6 6h12v12H6z",
    oldinga: "M3 5l9 7-9 7zM12 5l9 7-9 7z",
    xarita: "M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15",
    kompas: C + "M15.5 8.5l-2 5-5 2 2-5z",
    koz: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z",
    tarozi: "M12 3v18M7 21h10M4 7h16M4 7l-2.5 6a3 3 0 0 0 5 0L4 7M20 7l-2.5 6a3 3 0 0 0 5 0L20 7",
    oy: "M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z",
    quyosh: "M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5",
    bulut: "M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z",
    soat: C + "M12 7v5l3 2",
    rasm: "M3 5h18v14H3zM8.5 8.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3zM21 15l-5-5L5 19",
    video: "M3 5h13v14H3zM16 10l5-3v10l-5-3",
    musiqa: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0a3 3 0 1 1 6 0zM20 16a3 3 0 1 1-6 0a3 3 0 1 1 6 0z",
    karnay: "M3 10v4h3l7 5V5L6 10zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12",
    wifi: "M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01",
    vilka: "M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5",
    sumka: "M4 8h16v12H4zM9 8V6a3 3 0 0 1 6 0v2",
    avtobus: "M5 4h14v13H5zM5 11h14M8 17v3M16 17v3M8 14h.01M16 14h.01",
    daraxt: "M12 3l6 8h-3l4 6H5l4-6H6zM12 17v4",
    olcham: "M3 16 16 3l5 5L8 21zM7 12l2 2M10 9l2 2M13 6l2 2",
    kalkulyator: "M5 3h14v18H5zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01",
    osish: "M3 17l6-6 4 4 8-8M15 7h6v6",
    pasayish: "M3 7l6 6 4-4 8 8M15 17h6v-6",
    info: C + "M12 11v6M12 7.5h.01",
    savol: C + "M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7v.5M12 17h.01",
    plus: "M12 5v14M5 12h14",
    minus: "M5 12h14",
    terminal: "M3 4h18v16H3zM7 9l3 3-3 3M13 15h4",
    klaviatura: "M2 6h20v12H2zM6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10",
    qol: "M8 12V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7 6 6 0 0 1-5-3l-2.5-4.5a1.5 1.5 0 0 1 2.6-1.5L8 14",
    "bosh-suyak": "M12 3a8 8 0 0 0-5 14v3h10v-3a8 8 0 0 0-5-14zM9 11a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3zM15 11a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3zM10 20v-2M14 20v-2",
    "ayg-oqchi": "M4 11h16M6 11l1.5-6h9L18 11M8 16.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 1 1 5 0zM21 16.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 1 1 5 0zM8 16h8",
    zavod: "M3 21V10l5 3V10l5 3V10l5 3V4h3v17zM7 17h2M12 17h2M17 17h2"
  };
  /* Rasmiy logotiplar (to‘ldirilgan) */
  var LOGO = {
    python: "M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"
  };
  /* emoji → ikonka nomi (ro‘yxatda yo‘q emoji olib tashlanadi) */
  var M = {};
  function q(nom, s) { s.split(" ").forEach(function (e) { if (e) { M[e] = nom; } }); }
  q("ok", "✅ ✔ ☑ ✔️ 🟢 🆗");
  q("yoq", "❌ ✖ ❎ 🔴 🟥 ✖️");
  q("ogoh", "⚠ ⚠️ 🚧 🟡 🟠 🟨 ❗ ‼");
  q("taqiq", "⛔ 🚫 📵 🔇");
  q("tekshir", "🧪 🔬 🧫 🩺 🩻");
  q("yechim", "💡 🔦");
  q("xato", "🐞 🐛 🦠 🕷");
  q("maqsad", "🎯 🏹");
  q("kubok", "🏆 🥇 🥈 🥉 🏅 🎖");
  q("qadam", "👣 📶");
  q("grafik", "📊 📉 📈");
  q("telefon", "📱 📲 📞 ☎ 📟");
  q("talaba", "🎓 🧑‍🎓 👩‍🎓 🏫 🎒");
  q("asbob", "🧰 🛠 🛠️ 🔧 🔨 🪛 ⚒");
  q("toj", "👾 👑 🧙 🦖 ⚔ ⚔️ 🗡");
  q("kalit", "🔑 🗝 🪪 🛂");
  q("tabrik", "🎉 🎊 ✨ 💫 ✦ 🪄 🎁 🎂 🤩");
  q("robot", "🤖 🦾");
  q("royxat", "📋 🗒 🧾 📑 📇 📒 🗳");
  q("tez", "⚡ ⚡️ 🔋 💥");
  q("savat", "🛒 🛍 🛍️ 🏪 🧺");
  q("papka", "📁 📂 🗂 🗂️ 🗃");
  q("karta", "💳 🏧");
  q("qidiruv", "🔍 🔎 🧐 🔭");
  q("pazl", "🧩");
  q("globus", "🌐 🌍 🌎 🌏 🗺 🗺️ 🛰");
  q("qulf", "🔒 🔐 🔏");
  q("qulf-ochiq", "🔓");
  q("bino", "🏛 🏛️ 🏦 🏢 🏬 🏯 🕌 🏥 🏘 🏙 🏗 🏗️");
  q("qalqon", "🛡 🛡️ 🦉");
  q("hujjat", "📄 📃 📜 📰 🖹 📝 🗎");
  q("oyin", "🎮 🕹 🎲 🎰 🎟 🎫");
  q("oldinga", "⏩ ⏭ ⏮ ⏪");
  q("kutish", "⏳ ⌛");
  q("chat", "💬 🗨 🗣 💭");
  q("axlat", "🗑 🗑️ 🧹 🧯");
  q("kitob", "📚 📖 📘 📗 📕 📙 📓 📔");
  q("plus", "➕");
  q("minus", "➖");
  q("bayroq", "🏁 🚩 🏳 🎌");
  q("vaqt", "⏱ ⏲ ⏰");
  q("soat", "🕒 🕘 🕰 🕰️ ⌚ 🕐");
  q("takror", "🔁 🔄 🔃 ♻");
  q("aralash", "🔀");
  q("saqlash", "💾 💽 📀 💿");
  q("havola", "🔗 ⛓");
  q("sozlama", "⚙ ⚙️ 🎛 🔩");
  q("yurak", "❤ ❤️ 💜 🤍 💙 💚 💛 🧡 ♥");
  q("kompyuter", "🖥 🖥️ 💻 🖱 🖨 📺 🪟");
  q("noutbuk", "🧑‍💻 👩‍💻");
  q("ayg-oqchi", "🕵 🕵️ 🕵️‍♂️ 🕵️‍♀️ 🥷");
  q("baza", "🗄 🗄️ 🐘 🐬 🐳 🧮");
  q("yuborish", "📤 📨 📩 📧 📮 📬 ✉ ✉️ 🚀");
  q("xat", "📥 💌");
  q("layk", "👍 👍🏽 👏 💪 🙌 🤝");
  q("yulduz", "⭐ 🌟 ★");
  q("zavod", "🏭 🏗");
  q("pauza", "⏸ ⏯");
  q("toxta", "⏹");
  q("ijro", "▶️ ⏵ 🎬 🎞 📽 🎥");
  q("bosh-suyak", "☠ 💀 ☠️ 👻 😈 ⚰");
  q("miya", "🧠 🧬");
  q("quti", "📦 🧱 🎁");
  q("koz", "👁 👀 🙈 🕶 👓");
  q("uy", "🏠 🏡 🏚");
  q("tarozi", "⚖ ⚖️");
  q("oy", "🌙 🌛 😴");
  q("quyosh", "☀ ☀️ 🌤 ⛅ 🌄 🌦");
  q("bulut", "☁ ☁️ 🌧");
  q("kompas", "🧭");
  q("tanga", "🪙 💰 💲");
  q("pul", "💸 💵 💱 💴 💶 🏧");
  q("odam", "👤 🧑 👩 👨 👦 👧 🙋 🧑‍🏫 👨‍🏫 👩‍💼 👨‍💼 🧑‍💼 🧑‍🔧 💂 👨‍🍳 🤷 🙏");
  q("odamlar", "👥 👨‍👩‍👧 👯");
  q("qol", "👋 ✋ 🖐 ✍ ✍️ 👉 👇 👆 🤞");
  q("info", "ℹ ℹ️ 📌 📍");
  q("savol", "❓ ❔ 🤔 🤨");
  q("qalam", "✏ ✏️ 🖊 🖋 🖍 📐");
  q("olcham", "📏");
  q("rasm", "🖼 🎨 📸 📷");
  q("kamera", "📹");
  q("musiqa", "🎵 🎶 🎧 🎤 🎙");
  q("karnay", "🔊 📣 📢 🔔 🔈 🔉");
  q("qongiroq", "🚨");
  q("vilka", "🔌");
  q("wifi", "📡");
  q("mashina", "🚗 🚕 🏎 🚙");
  q("avtobus", "🚌 🚇 🚆 🚚 🚦 🚂 ✈ ✈️ 🚶");
  q("daraxt", "🌳 🌲 🌱 🌷 🌸 🌾 🍂");
  q("kalendar", "📅 📆 🗓");
  q("sumka", "💼 👔");
  q("olov", "🔥");
  q("osish", "⬆ ⬆️ 🔺");
  q("pasayish", "⬇ ⬇️ 🔻");
  q("terminal", "⌨ ⌨️");
  q("strelka", "➡ ➡️ 🔙 🔜");
  q("kubik", "🧊");
  q("joy", "🗺");
  /* Oddiy tipografik belgilar (emoji emas) — FE0F olib tashlanadi, o‘zi qoladi */
  var MATN = "✓✕✗✘▶◀▸▾▼▲△★●○◇◯▬▭☐◉◎◐❶❷✎©➜➤⏷↺↻☰♡⬛⬜▪○";
  var EMOJI_RE = /(?:[\u{1F1E6}-\u{1F1FF}]{2}|[\u{1F300}-\u{1FAFF}☀-➿⬀-⯿⌀-⏿←-⇿■-◿ℹ‼⁉〰〽©®](?:️|︎)?(?:‍[\u{1F300}-\u{1FAFF}☀-➿♀♂](?:️)?)*[\u{1F3FB}-\u{1F3FF}]?)/gu;
  var TOKEN_RE = /:ik-([a-z-]+):/g;
  var ANY_RE = /:ik-[a-z-]+:|[\u{1F1E6}-\u{1F1FF}\u{1F300}-\u{1FAFF}☀-➿⬀-⯿⌀-⏿ℹ‼⁉〰〽️]/u;
  var RANG = { ok: "ik-yashil", yoq: "ik-qizil", taqiq: "ik-qizil", ogoh: "ik-sariq", xato: "ik-qizil", kubok: "ik-sariq", yulduz: "ik-sariq" };
  var NS = "http://www.w3.org/2000/svg";
  function svg(nom) {
    var s = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false");
    var p = document.createElementNS(NS, "path");
    if (LOGO[nom]) { s.setAttribute("class", "ik ik-logo"); p.setAttribute("d", LOGO[nom]); }
    else { s.setAttribute("class", "ik ik-" + nom + (RANG[nom] ? " " + RANG[nom] : "")); p.setAttribute("d", I[nom] || I.info); }
    s.appendChild(p); return s;
  }
  function belgiNomi(e) {
    if (M[e]) { return M[e]; }
    var b = e.replace(/[️︎]/g, "").replace(/[\u{1F3FB}-\u{1F3FF}]/gu, "");
    if (M[b]) { return M[b]; }
    if (MATN.indexOf(b) >= 0 || /^[←-⇿■-◿]$/.test(b)) { return "=" + b; }
    if (b === "🐍") { return "python"; }
    return "";
  }
  var TASHQI = { TEXTAREA: 1, INPUT: 1, SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, OPTION: 1, TITLE: 1 };
  function chetla(n) {
    for (var e = n.parentNode; e && e.nodeType === 1; e = e.parentNode) {
      if (TASHQI[e.tagName] || e.isContentEditable) { return true; }
      if (e.classList && (e.classList.contains("pe-hl") || e.classList.contains("ik-yoq-qil"))) { return true; }
      if (e.namespaceURI === NS) { return true; }
    }
    return false;
  }
  function aylantir(t) {
    if (!t.parentNode || !t.isConnected) { return; }  // vidjet matnni shu orada almashtirgan bo'lishi mumkin
    var s = t.data; if (!ANY_RE.test(s)) { return; }
    if (chetla(t)) { return; }
    var re = new RegExp(TOKEN_RE.source + "|" + EMOJI_RE.source, "gu"), m, oxir = 0, fr = document.createDocumentFragment(), ozg = false, buf = "";
    while ((m = re.exec(s))) {
      buf += s.slice(oxir, m.index); oxir = re.lastIndex;
      var nom = m[1] ? m[1] : belgiNomi(m[0]);
      if (nom && nom.charAt(0) === "=") { buf += nom.slice(1); ozg = ozg || nom.slice(1) !== m[0]; continue; }
      ozg = true;
      if (!nom) { if (buf.slice(-1) === " " && s.charAt(oxir) === " ") { oxir++; } continue; }
      if (buf) { fr.appendChild(document.createTextNode(buf)); buf = ""; }
      fr.appendChild(svg(nom));
    }
    if (!ozg) { return; }
    buf += s.slice(oxir); if (buf) { fr.appendChild(document.createTextNode(buf)); }
    t.parentNode.replaceChild(fr, t);
  }
  function aylanib(root) {
    if (!root) { return; }
    if (root.nodeType === 3) { aylantir(root); return; }
    if (root.nodeType !== 1 || TASHQI[root.tagName]) { return; }
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), L = [], n;
    while ((n = w.nextNode())) { if (ANY_RE.test(n.data)) { L.push(n); } }
    L.forEach(aylantir);
    svgMatn(root);
    if (root.querySelectorAll) { [].forEach.call(root.querySelectorAll("option"), function (o) { if (ANY_RE.test(o.text)) { var y = tozaMatn(o.text); if (y !== o.text) { o.text = y; } } }); }
    if (root.querySelectorAll) {
      [].forEach.call(root.querySelectorAll("[title],[aria-label],[placeholder]"), atr);
      if (root.hasAttribute && (root.hasAttribute("title") || root.hasAttribute("aria-label"))) { atr(root); }
    }
  }
  function tozaMatn(s) {
    return s.replace(new RegExp(TOKEN_RE.source + "|" + EMOJI_RE.source, "gu"), function (e, nom) { if (nom) { return ""; } var b = belgiNomi(e); return b.charAt(0) === "=" ? b.slice(1) : ""; }).replace(/^\s+/, "").replace(/\s{2,}/g, " ");
  }
  /* SVG <text>/<tspan> ichidagi emoji: yolg‘iz emoji — o‘lchamiga mos ichki SVG ikonka, aralash matnda — emoji olib tashlanadi */
  function svgMatn(root) {
    if (!root || !root.querySelectorAll) { return; }
    var L = root.tagName === "text" ? [root] : [].slice.call(root.querySelectorAll("svg text"));
    L.forEach(function (t) {
      if (!t.isConnected) { return; }
      var s = t.textContent || ""; if (!ANY_RE.test(s)) { return; }
      var q = s.replace(/[️︎]/g, "").trim(), m = q.match(new RegExp("^(?:" + TOKEN_RE.source + "|" + EMOJI_RE.source + ")$", "u"));
      var nom = m ? (m[1] || belgiNomi(m[0])) : "";
      if (nom && nom.charAt(0) !== "=" && t.parentNode) {
        var bx; try { bx = t.getBBox(); } catch (e) { bx = null; }
        if (bx && bx.height) {
          var h = Math.max(bx.height, 8), ik = svg(nom);
          ik.setAttribute("x", bx.x + (bx.width - h) / 2); ik.setAttribute("y", bx.y); ik.setAttribute("width", h); ik.setAttribute("height", h); ik.style.setProperty("width", h + "px", "important"); ik.style.setProperty("height", h + "px", "important");
          var f = t.getAttribute("fill") || getComputedStyle(t).fill; if (f && f !== "none") { ik.style.color = f; }
          t.parentNode.replaceChild(ik, t); return;
        }
      }
      /* matn boshidagi emoji: o‘rniga bo‘sh joy (em-space) qoldirib, ikonkani shu joyga qo‘yamiz */
      var bosh = s.replace(/^\s+/, "").match(new RegExp("^(?:" + TOKEN_RE.source + "|" + EMOJI_RE.source + ")", "u"));
      var bnom = bosh ? (bosh[1] || belgiNomi(bosh[0])) : "";
      if (bnom && bnom.charAt(0) !== "=" && t.parentNode && !t.querySelector("tspan")) {
        var qolgan = tozaMatn(s.replace(/^\s+/, "").slice(bosh[0].length));
        t.textContent = " " + (qolgan ? " " + qolgan : "");
        var b2; try { b2 = t.getBBox(); } catch (e) { b2 = null; }
        if (b2 && b2.height) {
          var h2 = b2.height * 0.85, ik2 = svg(bnom);
          ik2.setAttribute("x", b2.x); ik2.setAttribute("y", b2.y + (b2.height - h2) / 2); ik2.setAttribute("width", h2); ik2.setAttribute("height", h2); ik2.style.setProperty("width", h2 + "px", "important"); ik2.style.setProperty("height", h2 + "px", "important");
          var f2 = t.getAttribute("fill") || getComputedStyle(t).fill; if (f2 && f2 !== "none") { ik2.style.color = f2; }
          t.parentNode.insertBefore(ik2, t);
        } else { t.textContent = qolgan; }
        return;
      }
      var yangi = tozaMatn(s); if (yangi !== s) { t.textContent = yangi; }
    });
  }
  function atr(e) { ["title", "aria-label", "placeholder"].forEach(function (a) { var v = e.getAttribute(a); if (v && ANY_RE.test(v)) { var y = tozaMatn(v); if (y !== v) { e.setAttribute(a, y); } } }); }  // faqat o‘zgarsa — aks holda MutationObserver cheksiz aylanadi
  window.ikonka = function (nom) { return svg(nom); };
  window.ikonkaHTML = function (nom) { var d = document.createElement("div"); d.appendChild(svg(nom)); return d.innerHTML; };
  var css = document.createElement("style");
  css.textContent = ".ik{display:inline-block;width:1.15em!important;height:1.15em!important;max-width:none!important;vertical-align:-.2em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}" +
    ".ik-logo{fill:currentColor;stroke:none}.ik-yashil{color:#16a34a}.ik-qizil{color:#dc2626}.ik-sariq{color:#d97706}" +
    "@media (prefers-color-scheme:dark){.ik-yashil{color:#4ade80}.ik-qizil{color:#f87171}.ik-sariq{color:#fbbf24}}" +
    "[data-theme=dark] .ik-yashil{color:#4ade80}[data-theme=dark] .ik-qizil{color:#f87171}[data-theme=dark] .ik-sariq{color:#fbbf24}" +
    "[data-theme=light] .ik-yashil{color:#16a34a}[data-theme=light] .ik-qizil{color:#dc2626}[data-theme=light] .ik-sariq{color:#d97706}";
  (document.head || document.documentElement).appendChild(css);
  function ishga() {
    if (document.title && ANY_RE.test(document.title)) { document.title = tozaMatn(document.title); }
    aylanib(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "characterData") { var pe = m.target.parentNode; if (pe && pe.namespaceURI === NS) { var tx = pe.closest ? pe.closest("text") : null; if (tx) { svgMatn(tx); } } else { aylantir(m.target); } }
        else { [].forEach.call(m.addedNodes, aylanib); if (m.type === "attributes") { atr(m.target); } }
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["title", "aria-label", "placeholder"] });
  }
  if (document.body) { ishga(); } else { document.addEventListener("DOMContentLoaded", ishga); }
})();
