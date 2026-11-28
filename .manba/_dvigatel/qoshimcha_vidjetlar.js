
  /* ================= HTML/CSS/SQL bo'yash (sodda) ================= */
  function boyaWeb(s) {
    var e = esc(s);
    e = e.replace(/(&lt;!--[\s\S]*?--&gt;)/g, "<span class='tc'>$1</span>")
         .replace(/(&lt;\/?)([a-zA-Z][\w-]*)/g, "$1<span class='tk'>$2</span>")
         .replace(/([\w-]+)=(&quot;[^&]*?&quot;)/g, "<span class='tb'>$1</span>=<span class='ts'>$2</span>");
    return e + "\n";
  }
  function boyaSql(s) {
    var KWS = /\b(SELECT|FROM|WHERE|AND|OR|NOT|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DROP|ALTER|ADD|PRIMARY|KEY|FOREIGN|REFERENCES|JOIN|INNER|LEFT|RIGHT|FULL|OUTER|ON|GROUP|BY|ORDER|HAVING|LIMIT|OFFSET|AS|DISTINCT|COUNT|SUM|AVG|MIN|MAX|IN|BETWEEN|LIKE|IS|NULL|UNIQUE|DEFAULT|CHECK|INDEX|VIEW|TRIGGER|BEGIN|COMMIT|ROLLBACK|TRANSACTION|ASC|DESC|UNION|ALL|EXISTS|CASE|WHEN|THEN|ELSE|END|INTEGER|TEXT|REAL|VARCHAR|INT|DATE|WITH|OVER|PARTITION)\b/gi;
    var out = "", last = 0, m, re = /(--[^\n]*)|('(?:''|[^'])*'?)|(\b\d+(?:\.\d+)?\b)/g;
    while ((m = re.exec(s))) {
      out += esc(s.slice(last, m.index)).replace(KWS, "<span class='tk'>$&</span>");
      out += "<span class='" + (m[1] ? "tc" : m[2] ? "ts" : "tn") + "'>" + esc(m[0]) + "</span>";
      last = re.lastIndex;
    }
    return out + esc(s.slice(last)).replace(KWS, "<span class='tk'>$&</span>") + "\n";
  }
  function oddiyMuharrir(kod, rows, boyovchi) {
    var ed = muharrir(kod, rows);
    var pre = ed.el.querySelector(".pe-hl");
    function upd() { pre.innerHTML = boyovchi(ed.ta.value); }
    ed.ta.addEventListener("input", upd); upd();
    var eskiSet = ed.set; ed.set = function (v) { eskiSet(v); upd(); };
    return ed;
  }
  function vidjetBosh(w, nishon, sarl) {
    w.classList.add("widget", "pyw");
    var head = el("div", "w-head", "<span class='w-badge'>" + nishon + "</span><span class='w-title'>" + esc(w.dataset.title || sarl) + "</span><span class='w-score'></span>");
    w.insertBefore(head, w.firstChild);
    if (w.dataset.desc) { head.insertAdjacentElement("afterend", el("p", "w-desc", w.dataset.desc)); }
    return head;
  }
  function saqlovchi(w, ed, tur) {
    var PFX = (window.KG && window.KG.prefix) || "kd26:";
    var kalit = PFX + (window.KG && window.KG.meta && window.KG.meta.id || location.pathname) + ":" + tur + ":" + w.id;
    try { var v = localStorage.getItem(kalit); if (v != null) { ed.set(v); } } catch (e) { }
    var to; ed.ta.addEventListener("input", function () { clearTimeout(to); to = setTimeout(function () { try { localStorage.setItem(kalit, ed.get()); } catch (e) { } }, 500); });
    return kalit;
  }

  /* ================= w-sql: SQLite (Pyodide sqlite3) ================= */
  var PY_SQL = String.raw`
import sqlite3, json
def _sql_ishlat(baza, sorov):
    con = sqlite3.connect(":memory:")
    natija = {"jadvallar": [], "xabar": [], "xato": None, "cols": None, "rows": None}
    try:
        if baza.strip(): con.executescript(baza)
    except Exception as e:
        natija["xato"] = "Baza tayyorlashda xato: " + str(e); return json.dumps(natija)
    buf = ""
    try:
        for qator in sorov.splitlines(True):
            buf += qator
            if sqlite3.complete_statement(buf):
                cur = con.execute(buf); buf = ""
                if cur.description:
                    natija["cols"] = [d[0] for d in cur.description]
                    natija["rows"] = [list(r) for r in cur.fetchmany(500)]
                elif cur.rowcount >= 0:
                    natija["xabar"].append("%d ta qator o‘zgardi" % cur.rowcount)
        if buf.strip():
            cur = con.execute(buf)
            if cur.description:
                natija["cols"] = [d[0] for d in cur.description]; natija["rows"] = [list(r) for r in cur.fetchmany(500)]
        con.commit()
    except Exception as e:
        natija["xato"] = type(e).__name__ + ": " + str(e)
    for (t,) in con.execute("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name"):
        cols = [r[1] for r in con.execute("PRAGMA table_info('%s')" % t.replace("'", "''"))]
        n = con.execute("SELECT COUNT(*) FROM \"%s\"" % t.replace('"', '""')).fetchone()[0]
        natija["jadvallar"].append([t, cols, n])
    return json.dumps(natija, default=str)
def _sql_holat(baza, sorov, tekshir):
    con = sqlite3.connect(":memory:")
    try:
        if baza.strip(): con.executescript(baza)
        con.executescript(sorov)
        cur = con.execute(tekshir)
        return json.dumps({"cols": [d[0] for d in cur.description], "rows": [list(r) for r in cur.fetchall()]}, default=str)
    except Exception as e:
        return json.dumps({"xato": type(e).__name__ + ": " + str(e)})
`;
  var sqlTayyor = null;
  function sqlYukla() {
    if (sqlTayyor) { return sqlTayyor; }
    sqlTayyor = yukla().then(function (p) { return p.loadPackage("sqlite3").catch(function () { }).then(function () { p.runPython(PY_SQL); return p; }); });
    sqlTayyor.catch(function () { sqlTayyor = null; });
    return sqlTayyor;
  }
  function jadvalHtml(cols, rows) {
    if (!cols) { return ""; }
    return "<div class='table-wrap sql-nat'><table><thead><tr>" + cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      (rows.length ? rows.map(function (r) { return "<tr>" + r.map(function (v) { return "<td>" + (v === null ? "<i class='nul'>NULL</i>" : esc(v)) + "</td>"; }).join("") + "</tr>"; }).join("") : "<tr><td colspan='" + cols.length + "' style='color:var(--muted)'>(natija bo‘sh — 0 ta qator)</td></tr>") +
      "</tbody></table><small class='sql-n'>" + rows.length + " ta qator</small></div>";
  }
  function sqlVidjet(w) {
    sanoq++; if (!w.id) { w.id = "sql" + sanoq; }
    var baza = dedent(($("script.baza", w) || {}).textContent || "");
    var asl = dedent(($("script.kod", w) || {}).textContent || "");
    var yechEl = $("script.yechim", w); var yechim = yechEl ? dedent(yechEl.textContent) : null;
    var tekshirSql = w.dataset.tekshir || null;      // DML topshiriqlar uchun: natijaviy holatni tekshiruvchi SELECT
    var tartib = w.hasAttribute("data-tartib") || (yechim && /order\s+by/i.test(yechim));
    vidjetBosh(w, yechim ? "SQL topshiriq" : "SQL", "So‘rovni ishga tushiring");
    var ed = oddiyMuharrir(asl, +w.dataset.rows || 4, boyaSql); w.appendChild(ed.el);
    saqlovchi(w, ed, "sql");
    var bar = el("div", "pe-bar");
    var bRun = el("button", "btn primary sm", "▶ Bajarish"); bRun.type = "button"; bRun.title = "Ctrl+Enter"; bar.appendChild(bRun);
    var bTest = null; if (yechim) { bTest = el("button", "btn sm pe-test", "🧪 Tekshirish"); bTest.type = "button"; bar.appendChild(bTest); }
    var bJad = el("button", "btn sm", "📋 Jadvallar"); bJad.type = "button"; bar.appendChild(bJad);
    var bReset = el("button", "btn sm", "↺ Asl so‘rov"); bReset.type = "button"; bar.appendChild(bReset);
    var bYech = null; if (yechim) { bYech = el("button", "btn sm pe-yech", "💡 Yechimni ko‘rish"); bYech.type = "button"; bar.appendChild(bYech); }
    bar.appendChild(el("span", "py-holat")); w.appendChild(bar);
    var out = el("div", "sql-out"); out.innerHTML = "<p class='pe-ph'>Natija jadvali shu yerda chiqadi…</p>"; w.appendChild(out);
    var jad = el("div", "sql-jad"); jad.hidden = true; w.appendChild(jad);
    var tres = el("div", "pe-tests"); w.appendChild(tres);
    function busy(b) { [bRun, bTest].forEach(function (x) { if (x) { x.disabled = b; } }); }
    function ishlat(sorov) { return sqlYukla().then(function (p) { var f = p.globals.get("_sql_ishlat"); var r = JSON.parse(f(baza, sorov)); f.destroy(); return r; }); }
    function jadvallar(r) { jad.innerHTML = "<b>📋 Bazadagi jadvallar:</b> " + r.jadvallar.map(function (t) { return "<span class='chip'><b>" + esc(t[0]) + "</b> (" + t[1].map(esc).join(", ") + ") · " + t[2] + " qator</span>"; }).join(" "); }
    function run() {
      busy(true); holat(py ? "" : "⏳ SQL muhiti yuklanmoqda (faqat birinchi marta)…");
      ishlat(ed.get()).then(function (r) {
        var h = "";
        if (r.xato) { h += "<div class='pe-hint'><b>⚠ Xato:</b> " + esc(r.xato) + "<br><small>🤖 Maslahat: jadval va ustun nomlarini «📋 Jadvallar» tugmasi bilan tekshiring, vergul va qo‘shtirnoqlarga qarang, har so‘rov oxirida «;» qo‘ying.</small></div>"; }
        if (r.cols) { h += jadvalHtml(r.cols, r.rows); }
        if (!r.cols && !r.xato) { h += "<p class='pe-ph'>" + (r.xabar.length ? esc(r.xabar.join("; ")) : "So‘rov bajarildi (natija jadvali yo‘q).") + "</p>"; }
        out.innerHTML = h; jadvallar(r); holat("");
      }).catch(function (e) { out.textContent = "SQL muhiti yuklanmadi: " + e; holat(""); }).then(function () { busy(false); });
    }
    function solishtir(a, b) {
      if (!a || !b || a.xato || b.xato) { return false; }
      var A = (a.rows || []).map(function (r) { return JSON.stringify(r); }), B = (b.rows || []).map(function (r) { return JSON.stringify(r); });
      if (A.length !== B.length) { return false; }
      if (!tartib) { A.sort(); B.sort(); }
      return A.every(function (x, i) { return x === B[i]; });
    }
    function test() {
      busy(true); tres.innerHTML = ""; holat(py ? "" : "⏳ SQL muhiti yuklanmoqda…");
      sqlYukla().then(function (p) {
        var r1, r2;
        if (tekshirSql) { var f = p.globals.get("_sql_holat"); r1 = JSON.parse(f(baza, ed.get(), tekshirSql)); r2 = JSON.parse(f(baza, yechim, tekshirSql)); f.destroy(); }
        else { var g = p.globals.get("_sql_ishlat"); r1 = JSON.parse(g(baza, ed.get())); r2 = JSON.parse(g(baza, yechim)); g.destroy(); }
        var ok = solishtir(r1, r2);
        tres.innerHTML = "<div class='pe-tsum " + (ok ? "ok" : "no") + "'>" + (ok ? "🎉 To‘g‘ri! Natija kutilgan natija bilan bir xil. +20 XP" : "Hali emas: natija kutilganidan farq qiladi" + (r1.xato ? " (xato: " + esc(r1.xato) + ")" : "") + ". Qatorlar, ustunlar va shartlarni qayta tekshiring.") + "</div>" +
          (ok ? "" : "<details class='pe-t no'><summary>Kutilgan natijani ko‘rish</summary><div>" + jadvalHtml(r2.cols, r2.rows || []) + "</div></details>");
        $(".w-score", w).textContent = ok ? "✓" : "✕";
        if (window.KG) { window.KG.setScore(w.id, ok ? 1 : 0, 1, w.dataset.title || "SQL topshiriq"); }
        holat("");
      }).catch(function (e) { tres.textContent = "SQL muhiti yuklanmadi: " + e; holat(""); }).then(function () { busy(false); });
    }
    bRun.addEventListener("click", run);
    ed.ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); } });
    if (bTest) { bTest.addEventListener("click", test); }
    bJad.addEventListener("click", function () { if (jad.hidden && !jad.innerHTML) { ishlat("").then(function (r) { jadvallar(r); jad.hidden = false; }); } else { jad.hidden = !jad.hidden; } });
    bReset.addEventListener("click", function () { if (ed.get() !== asl && !confirm("So‘rovingiz o‘chib, asl so‘rov qaytariladi. Davom etasizmi?")) { return; } ed.set(asl); });
    if (bYech) { bYech.addEventListener("click", function () { if (!confirm("Avval o‘zingiz urinib ko‘rdingizmi?")) { return; } ed.set(yechim); }); }
  }

  /* ================= w-web: HTML/CSS/JS jonli muharrir ================= */
  function webVidjet(w) {
    sanoq++; if (!w.id) { w.id = "web" + sanoq; }
    var qism = { html: $("script.html", w), css: $("script.css", w), js: $("script.js", w) };
    var talabEl = $("script.talablar", w), yechEl = $("script.yechim", w);
    var talablar = null; try { talablar = talabEl ? JSON.parse(talabEl.textContent) : null; } catch (e) { console.error("talablar JSON", e); }
    vidjetBosh(w, talablar ? "Veb topshiriq" : "Veb", "Kodni o‘zgartiring — natija darhol ko‘rinadi");
    var tablar = el("div", "web-tab"), eds = {}, joriyT = null;
    ["html", "css", "js"].forEach(function (t) {
      if (!qism[t] && !(t === "html")) { return; }
      var b = el("button", "btn sm", t.toUpperCase()); b.type = "button"; b.dataset.t = t; tablar.appendChild(b);
      var ed = oddiyMuharrir(dedent(qism[t] ? qism[t].textContent : ""), +w.dataset.rows || 8, t === "html" ? boyaWeb : function (s) { return esc(s) + "\n"; });
      ed.el.hidden = true; eds[t] = ed; saqlovchi(w, ed, "web-" + t);
    });
    w.appendChild(tablar);
    Object.keys(eds).forEach(function (t) { w.appendChild(eds[t].el); });
    function tanla(t) { joriyT = t; Object.keys(eds).forEach(function (k) { eds[k].el.hidden = k !== t; }); $$("button", tablar).forEach(function (b) { b.classList.toggle("primary", b.dataset.t === t); }); }
    $$("button", tablar).forEach(function (b) { b.addEventListener("click", function () { tanla(b.dataset.t); }); });
    tanla("html");
    var bar = el("div", "pe-bar");
    var bTest = null; if (talablar) { bTest = el("button", "btn sm pe-test", "🧪 Tekshirish"); bTest.type = "button"; bar.appendChild(bTest); }
    var bReset = el("button", "btn sm", "↺ Asl kod"); bReset.type = "button"; bar.appendChild(bReset);
    var bYech = null; if (yechEl) { bYech = el("button", "btn sm pe-yech", "💡 Yechimni ko‘rish"); bYech.type = "button"; bar.appendChild(bYech); }
    bar.appendChild(el("span", "py-holat", "↻ natija avtomatik yangilanadi"));
    w.appendChild(bar);
    var fr = document.createElement("iframe"); fr.className = "web-natija"; fr.title = "Natija"; fr.style.height = (+w.dataset.height || 260) + "px";
    w.appendChild(fr);
    var tres = el("div", "pe-tests"); w.appendChild(tres);
    function hujjat() {
      var c = eds.css ? eds.css.get() : "", j = eds.js ? eds.js.get() : "";
      return "<!doctype html><html><head><meta charset='utf-8'><style>body{font-family:system-ui,sans-serif;margin:12px}" + c + "</style></head><body>" + eds.html.get() + (j ? "<script>try{" + j.replace(/<\/script/gi, "<\\/script") + "\n}catch(e){document.body.insertAdjacentHTML('beforeend','<pre style=\"color:#c00\">JS xato: '+e.message+'</pre>')}<\/script>" : "") + "</body></html>";
    }
    var to; function yangila() { clearTimeout(to); to = setTimeout(function () { fr.srcdoc = hujjat(); }, 350); }
    Object.keys(eds).forEach(function (k) { eds[k].ta.addEventListener("input", yangila); });
    fr.srcdoc = hujjat();
    function test() {
      var d = fr.contentDocument; if (!d) { return; }
      var got = 0, html = [];
      talablar.forEach(function (t) {
        var ok = false;
        try { ok = t.sel ? !!d.querySelector(t.sel) && (t.min ? d.querySelectorAll(t.sel).length >= t.min : true) : !!(new Function("document", "window", t.js))(d, fr.contentWindow); } catch (e) { ok = false; }
        if (ok) { got++; }
        html.push("<div class='web-t " + (ok ? "ok" : "no") + "'>" + (ok ? "✓ " : "✕ ") + esc(t.nom) + "</div>");
      });
      tres.innerHTML = "<div class='pe-tsum " + (got === talablar.length ? "ok" : "no") + "'>" + (got === talablar.length ? "🎉 Barcha talablar bajarildi! +" + (talablar.length * 10) + " XP" : "Talablar: " + got + " / " + talablar.length + " bajarildi.") + "</div>" + html.join("");
      $(".w-score", w).textContent = got + " / " + talablar.length;
      if (window.KG) { window.KG.setScore(w.id, got, talablar.length, w.dataset.title || "Veb topshiriq"); }
    }
    if (bTest) { bTest.addEventListener("click", function () { fr.srcdoc = hujjat(); fr.onload = function () { fr.onload = null; setTimeout(test, 100); }; }); }
    bReset.addEventListener("click", function () { if (!confirm("Kodingiz asl holiga qaytariladi. Davom etasizmi?")) { return; } Object.keys(eds).forEach(function (k) { eds[k].set(dedent(qism[k] ? qism[k].textContent : "")); }); yangila(); });
    if (bYech) { bYech.addEventListener("click", function () { if (!confirm("Avval o‘zingiz urinib ko‘rdingizmi?")) { return; } var y = dedent(yechEl.textContent); var m = y.match(/<style>([\s\S]*?)<\/style>/i); if (m && eds.css) { eds.css.set(m[1].trim()); y = y.replace(m[0], "").trim(); } eds.html.set(y); yangila(); }); }
  }
  $$(".w-sql").forEach(sqlVidjet);
  $$(".w-web").forEach(webVidjet);
