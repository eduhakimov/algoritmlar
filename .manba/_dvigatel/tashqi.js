/* ===== tashqi.js — sayt tashqarisiga olib boruvchi havolalar yangi oynada ochiladi (rel="noopener") =====
 * Ichki: joriy host va eduhakimov.github.io. mailto:, tel:, javascript:, # havolalari va download havolalari tegilmaydi.
 * Keyin qo'shilgan havolalar ham (vidjetlar) bosilganda tekshiriladi.
 */
(function () {
  "use strict";
  if (window.__tashqiJs) { return; } window.__tashqiJs = 1;
  var ICHKI = { "eduhakimov.github.io": 1 };
  function tashqimi(a) {
    if (!a || !a.getAttribute) { return false; }
    var h = a.getAttribute("href");
    if (!h || h.charAt(0) === "#" || /^(mailto|tel|javascript|data|blob):/i.test(h) || a.hasAttribute("download")) { return false; }
    if (!/^(https?:)?\/\//i.test(h)) { return false; }
    var host = (a.hostname || "").toLowerCase();
    return !!host && host !== location.hostname.toLowerCase() && !ICHKI[host];
  }
  function belgila(a) {
    if (!tashqimi(a)) { return; }
    if (a.getAttribute("target") !== "_blank") { a.setAttribute("target", "_blank"); }
    var rel = (a.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
    if (rel.indexOf("noopener") < 0) { rel.push("noopener"); a.setAttribute("rel", rel.join(" ")); }
  }
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (a) { belgila(a); }
  }, true);
  function hammasi() { [].forEach.call(document.querySelectorAll("a[href]"), belgila); }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", hammasi); } else { hammasi(); }
})();
