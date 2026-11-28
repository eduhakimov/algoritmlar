# -*- coding: utf-8 -*-
"""Kafedra interaktiv darsliklari uchun umumiy yig'uvchi.

Foydalanish:
    python -I qurish.py <slug>              — fanning barcha darslari, bosh sahifa, sitemap, sayt.js
    python -I qurish.py <slug> m03 a05      — faqat ko'rsatilgan darslar (boshqa fayllarga tegilmaydi)
Manba:   ../<slug>/kurs.py (fan dasturi, so'zma-so'z), ../<slug>/sozlama.py, ../<slug>/tema.css, ../<slug>/darslar/*.html
Natija:  D:/Bahtiyor/Saytlar/<slug>/ (GitHub Pages sayti)
"""
import os, re, json, sys, html, hashlib, importlib.util, shutil

DV = os.path.dirname(os.path.abspath(__file__))
KURSLAR = os.path.dirname(DV)
SAYTLAR = os.path.dirname(KURSLAR)

def yukla_modul(nom, yol):
    spec = importlib.util.spec_from_file_location(nom, yol)
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m

def oqi(p): return open(p, encoding="utf-8").read()

def slug_fayl(n, t):
    t = re.sub(r"[‘’ʻʼ'`]", "", t)
    t = re.sub(r"\(.*?\)", "", t) if len(t) > 70 else t
    t = re.sub(r"[^A-Za-z0-9]+", "_", t).strip("_")
    return ("%02d_%s" % (n, t))[:64].rstrip("_") + ".html"

class Kurs:
    def __init__(self, slug):
        self.slug = slug
        self.dir = os.path.join(KURSLAR, slug)
        self.k = yukla_modul("kurs_" + slug.replace("-", "_"), os.path.join(self.dir, "kurs.py"))
        self.s = yukla_modul("sozlama_" + slug.replace("-", "_"), os.path.join(self.dir, "sozlama.py"))
        self.sayt = os.path.join(SAYTLAR, slug)
        self.asl = "https://eduhakimov.github.io/%s/" % slug
        lab = getattr(self.k, "AMALIY_TUR", "amaliy") == "laboratoriya"
        self.PAPKA = {"m": "1_Maruza_darslari", "a": "2_Laboratoriya_ishlari" if lab else "2_Amaliy_mashgulotlar"}
        self.NOM = {"m": "ma’ruza", "a": "laboratoriya ishi" if lab else "amaliy mashg‘ulot"}
        self.TURI = {"m": "Ma’ruza darsi", "a": "Laboratoriya ishi" if lab else "Amaliy mashg‘ulot"}
        self.lab = lab
        self.lab3 = list(getattr(self.k, "LABORATORIYA", []) or [])
        self.tillar = TIL.kurs_tillari(slug)  # tarjimasi bor tillar (en/ru/zh)  # alohida laboratoriya ro'yxati (ixtiyoriy)
        if self.lab3:
            self.PAPKA["l"] = "3_Laboratoriya_ishlari"; self.NOM["l"] = "laboratoriya ishi"; self.TURI["l"] = "Laboratoriya ishi"
        if DV not in sys.path: sys.path.insert(0, DV)
        from css_ikon import emojisiz  # CSS'dagi emoji -> SVG mask (emojisiz qoida)
        self.css = emojisiz(oqi(os.path.join(DV, "asos.css")) + "\n" + oqi(os.path.join(DV, "vidjet.css")) + "\n" + oqi(os.path.join(self.dir, "tema.css")))
        self.js = oqi(os.path.join(DV, "dvigatel.js")).replace("da26", "%s26" % getattr(self.s, "PREFIKS", "kd"))

    def royxat(self):
        out = []
        for k, data in (("m", self.k.MARUZA), ("a", self.k.AMALIY), ("l", self.lab3)):
            for i, d in enumerate(data, 1):
                soat, title = d[0], d[1].strip()
                plan = [toza(p) for p in d[2]] if len(d) > 2 and d[2] else None
                t = toza(title)
                out.append(dict(k=k, n=i, soat=soat, title=t, plan=plan, fayl=slug_fayl(i, t),
                                manba=os.path.join(self.dir, "darslar", "%s%02d.html" % (k, i))))
        return out

HAVOLA = re.compile(r"\s*\[[\d,;\s–-]+\]\.?\s*$")  # fan dasturidagi adabiyot havolalari: [1,2,11]

def toza(t):
    return HAVOLA.sub("", t.strip()).strip().rstrip(".").strip()

def amaliy_reja(title):
    return [toza(s) for s in re.split(r"(?<=\.)\s+(?=[A-ZO‘a-z0-9])", toza(title)) if toza(s)]

def meta_ajrat(src):
    m = re.match(r"\s*<!--meta\s*(\{.*?\})\s*-->", src, re.S)
    if not m: raise ValueError("meta bloki topilmadi")
    return json.loads(m.group(1)), src[m.end():]

def tekshir(body):
    xato = []
    toza = re.sub(r"<script\b[^>]*>.*?</script>", "", body, flags=re.S)
    for tag in ("section", "div", "details", "table", "ul", "ol"):
        o = len(re.findall(r"<%s[\s>]" % tag, toza)); c = len(re.findall(r"</%s>" % tag, toza))
        if o != c: xato.append("<%s> ochilgan %d, yopilgan %d" % (tag, o, c))
    for m in re.finditer(r'<script type="application/json"[^>]*>(.*?)</script>', body, re.S):
        try: json.loads(m.group(1))
        except Exception as e: xato.append("JSON xato: %s … %s" % (e, m.group(1)[:80]))
    if "<h1" in toza: xato.append("darsda <h1> bo‘lmasligi kerak")
    return xato

def dars_html(K, L, hammasi, pyv):
    S = K.s
    src = oqi(L["manba"])
    meta, body = meta_ajrat(src)
    xatolar = tekshir(body)
    k, n = L["k"], L["n"]
    plan = L["plan"] or amaliy_reja(L["title"])
    dur = meta.get("duration") or ("%d akademik soat (%d daqiqa)" % (L["soat"], L["soat"] * 40))
    c = [0]
    def pid(m):
        c[0] += 1; tag = m.group(0)
        return tag if " id=" in tag else tag.replace('class="w-py"', 'class="w-py" id="py-%d"' % c[0], 1)
    body = re.sub(r'<div class="w-py"[^>]*>', pid, body)
    lm = {"id": {"m": "M%02d", "a": "A%02d", "l": "L%02d"}[k] % n, "kind": "maruza" if k == "m" else ("laboratoriya" if (K.lab or k == "l") else "amaliy"), "num": n,
          "prog": S.PROG, "title": L["title"], "lead": meta.get("lead", ""), "duration": dur, "goals": meta.get("goals", []), "plan": plan, "file": L["fayl"]}
    goals = "".join("<li>%s</li>" % g for g in meta.get("goals", []))
    planh = "".join("<li>%s</li>" % p for p in plan)
    reja = ('<section class="sec" data-toc="Maqsad va reja" data-no="★"><h2>Dars maqsadi va rejasi</h2>'
            '<div class="grid c2"><div class="card"><h4 style="margin-top:0;color:var(--accent)">Dars yakunida siz…</h4><ul class="clean">%s</ul></div>'
            '<div class="card"><h4 style="margin-top:0;color:var(--accent)">%s</h4><ol class="plan">%s</ol></div></div>%s</section>'
            % (goals, getattr(K.k, "REJA_SARLAVHA", "Reja (fan dasturi bo‘yicha)"), planh, ('<div class="%s"><p>%s</p></div>' % (getattr(S, "MASKOT_SINF", "pyto"), meta["pyto"])) if meta.get("pyto") else ""))
    bir = [x for x in hammasi if x["k"] == k]; i = bir.index(L)
    prev = bir[i - 1] if i > 0 else None; nxt = bir[i + 1] if i + 1 < len(bir) else None
    def pl(x, cls, lab):
        return '<a class="%s" href="%s"><small>%s</small><b>%d-%s. %s</b></a>' % (cls, x["fayl"], lab, x["n"], K.NOM[x["k"]], html.escape(x["title"]))
    pager = '<nav class="pager">%s%s</nav>' % (pl(prev, "prev", "← Oldingi dars") if prev else '<span class="ph"></span>', pl(nxt, "next", "Keyingi dars →") if nxt else '<span class="ph"></span>')
    title_tag = "%d-%s. %s — %s" % (n, K.NOM[k], L["title"], K.k.FAN["nom"])
    desc = html.escape(re.sub(r"<[^>]+>", "", meta.get("lead", ""))[:300], quote=True)
    z = meta.get("z")
    py_skript = ('<script src="../py.js?v=%s"></script>' % pyv) if re.search(r'class="w-(py|trace|sql|web)"', body) else ""
    h1c = ' class="uzun"' if len(L["title"]) > 90 else ""
    return f"""<!doctype html>
<html lang="uz" data-theme="{S.TEMA_STANDART}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title_tag)}</title>
<meta name="description" content="{desc}">
<meta name="author" content="Hakimov Bahtiyorjon Muzaffar o‘g‘li">
<link rel="canonical" href="{K.asl}{K.PAPKA[k]}/{L['fayl']}">
<meta name="theme-color" content="{S.RANG}">
{S.FONTS}
<script>try{{document.documentElement.setAttribute('data-theme',localStorage.getItem('{S.PREFIKS}26:theme')||'{S.TEMA_STANDART}')}}catch(e){{}}</script>
<script src="../sayt.js" data-ks-ulangan></script>
<style>
{K.css}
</style>
</head>
<body data-prog="{S.PROG}">
<script type="application/json" id="lesson-meta">{json.dumps(lm, ensure_ascii=False)}</script>
<header class="topbar">
  <button class="icon-btn toc-toggle" id="tocBtn" type="button" aria-label="Mundarija"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg></button>
  <a class="brand" href="../index.html"><span class="logo">{S.LOGO}</span><span>{html.escape(K.k.FAN['nom'])}</span></a>
  <span class="crumb">/ {K.TURI[k]} / {n}-{K.NOM[k]}</span>
  <div class="actions">
    <a class="icon-btn" href="../index.html" aria-label="Bosh sahifa" title="Bosh sahifa"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg></a>
    <button class="icon-btn" id="themeBtn" type="button" aria-label="Mavzu rangini almashtirish" title="Qorong‘i / yorug‘ rejim"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>
  </div>
  <div class="read-progress"></div>
</header>
<div class="scrim"></div>
<div class="layout">
<aside class="toc" aria-label="Mundarija">
  <div class="toc-title">Mundarija</div>
  <nav id="tocList"></nav>
  <div class="toc-progress">O‘zlashtirish: <span id="tocPct"></span><div class="bar"><i id="tocBar"></i></div></div>
</aside>
<main>
<header class="hero">
  <span class="kicker">{K.TURI[k]} · {S.KICKER}</span>
  <h1{h1c}>{html.escape(L['title'])}</h1>
  <p class="lead">{meta.get('lead', '')}</p>
  <div class="meta">
    <span class="chip">:ik-kitob: <b>{n}-{K.NOM[k]}</b></span>
    <span class="chip">⏱ <b>{dur}</b></span>
    {S.CHIP}
    {('<span class="chip">⚡ ' + z + '</span>') if z else ''}
  </div>
  <div class="num">{n:02d}</div>
</header>
{reja}
{body.strip()}
<section class="final" id="natija">
  <h2>Darsdagi natijangiz</h2>
  <p style="color:var(--text-2);margin:0">Natijalar shu brauzerda saqlanadi. Barcha bo‘limlarni o‘qing, mashqlar va topshiriqlarni bajaring.</p>
  <div class="stats" id="finalStats"></div>
  <div id="finalList" class="row"></div>
  <h3>Shaxsiy eslatmalarim</h3>
  <div class="notes-box"></div>
  <div class="row" style="margin-top:16px"><button class="btn sm" id="resetBtn" type="button">↻ Natijalarni tozalash</button></div>
</section>
{pager}
<footer class="foot">© 2026 Hakimov Bahtiyorjon Muzaffar o‘g‘li · {getattr(K.k, "FOOT_DASTUR", "«%s» fan dasturi (%s) asosida" % (K.k.FAN['nom'], K.k.FAN.get('kod', '')))} · Andijon davlat universiteti · <a href="../index.html">Kurs sahifasi</a> · <a href="https://eduhakimov.github.io/" rel="author">:ik-uy: Bosh sahifa · eduhakimov.github.io</a></footer>
</main>
</div>
<button class="icon-btn to-top" type="button" aria-label="Yuqoriga">↑</button>
<script>
{K.js}
</script>
{py_skript}
</body>
</html>
""", xatolar

def index_html(K, hammasi):
    S, F = K.s, K.k.FAN
    def karta(x):
        bor = os.path.exists(x["manba"])
        ic = ":ik-mikrofon:" if x["k"] == "m" else (":ik-tekshir:" if (K.lab or x["k"] == "l") else ":ik-asbob:")
        b = '<small>%s %d-%s · %d soat</small><b>%s</b>' % (ic, x["n"], K.NOM[x["k"]], x["soat"], html.escape(x["title"]))
        return ('<a class="dk" href="%s/%s">%s<span class="go">Ochish →</span></a>' % (K.PAPKA[x["k"]], x["fayl"], b)) if bor else '<div class="dk off">%s<span class="go">tayyorlanmoqda</span></div>' % b
    by = {(x["k"], x["n"]): x for x in hammasi}
    mods = ""
    for i, (mn, items) in enumerate(S.MODULLAR, 1):
        mods += '<section class="mod"><h3><span>%02d</span>%s</h3><div class="dgrid">%s</div></section>' % (i, html.escape(mn), "".join(karta(by[t]) for t in items if t in by))
    qamrab = set(t for _, items in S.MODULLAR for t in items)
    qolgan = [x for x in hammasi if (x["k"], x["n"]) not in qamrab]
    if qolgan: mods += '<section class="mod"><h3><span>+</span>Boshqa darslar</h3><div class="dgrid">%s</div></section>' % "".join(karta(x) for x in qolgan)
    tayyor = sum(1 for x in hammasi if os.path.exists(x["manba"]))
    nm = len(K.k.MARUZA); na = len(K.k.AMALIY); nl = len(K.lab3)
    lab_chip = ('<span class="chip">:ik-tekshir: <b>%d</b> laboratoriya ishi</span>' % nl) if nl else ""
    lab_tavsif = (" va %d ta laboratoriya ishi" % nl) if nl else ""
    feat = "".join('<div><span class="e">%s</span><b>%s</b>%s</div>' % f for f in S.XUSUSIYATLAR)
    mos = "".join("<tr><td>%s</td><td>%s</td></tr>" % (html.escape(os.path.basename(a)), html.escape(b)) for a, b in getattr(K.k, "MOSLIK", []))
    mos_html = ('<h2>Fan dasturining boshqa variantlari</h2><p style="color:var(--text-2)">Quyidagi yo‘nalish va ta’lim shakllari uchun mavzular ham shu darslardan olinadi:</p><div class="table-wrap"><table><thead><tr><th>Fan dasturi fayli</th><th>Izoh</th></tr></thead><tbody>%s</tbody></table></div>' % mos) if mos else ""
    return f"""<!doctype html>
<html lang="uz" data-theme="{S.TEMA_STANDART}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(F['nom'])} — interaktiv darslik</title>
<meta name="description" content="«{html.escape(F['nom'])}» fanidan interaktiv darslik: {nm} ta ma’ruza, {na} ta {K.NOM['a']}{lab_tavsif}. {html.escape(S.TAVSIF)}">
<meta name="author" content="Hakimov Bahtiyorjon Muzaffar o‘g‘li">
<link rel="canonical" href="{K.asl}">
<meta name="theme-color" content="{S.RANG}">
{S.FONTS}
<script>try{{document.documentElement.setAttribute('data-theme',localStorage.getItem('{S.PREFIKS}26:theme')||'{S.TEMA_STANDART}')}}catch(e){{}}</script>
<script src="sayt.js" data-ks-ulangan></script>
<style>
{K.css}
.ix{{max-width:1180px;margin:0 auto;padding:28px 20px 80px}}
.ix-top{{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:26px}}
.ix-top .brand{{min-width:0;flex:1 1 auto}}.ix-top .brand>span:last-child{{white-space:normal;overflow-wrap:anywhere;min-width:0}}.ix-top .icon-btn{{flex:none}}
.ix-hero{{position:relative;padding:44px 36px;border-radius:28px;border:1px solid var(--line);background:linear-gradient(135deg,rgba(var(--accent-rgb),.12),rgba(var(--accent-rgb),.03));overflow:hidden}}
.ix-hero h1{{font-size:clamp(2rem,5vw,3.4rem);margin:8px 0 14px;line-height:1.05}}
.ix-hero p{{max-width:760px;color:var(--text-2);font-size:1.08rem}}
.ix-stats{{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}}
.mod{{margin-top:34px}}
.mod h3{{display:flex;align-items:center;gap:12px;font-size:1.2rem;margin-bottom:14px}}
.mod h3 span{{font:700 .9rem var(--f-mono);color:var(--bg);background:var(--accent);border-radius:10px;padding:4px 9px}}
.dgrid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}}
.dk{{display:flex;flex-direction:column;gap:6px;padding:16px 18px;border-radius:18px;background:var(--surface);border:1px solid var(--line);text-decoration:none;color:var(--text);transition:transform .15s,border-color .15s}}
a.dk:hover{{transform:translateY(-3px);border-color:var(--accent)}}
.dk small{{font:600 .78rem var(--f-mono);color:var(--accent)}}
.dk b{{font-weight:600;line-height:1.35}}
.dk .go{{margin-top:auto;font-size:.85rem;color:var(--text-2)}}
.dk.off{{opacity:.55}}
.ix h2{{margin:46px 0 14px}}
.ix table{{width:100%;border-collapse:collapse}}
.ix td,.ix th{{border:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}}
.ix th{{background:var(--surface-2)}}
.feat{{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}}
.feat div{{padding:16px 18px;border-radius:16px;background:var(--surface);border:1px solid var(--line)}}
.feat b{{display:block;margin:6px 0 4px}}
.feat .e{{font-size:1.6rem}}
.foot2{{margin-top:50px;color:var(--muted);font-size:.9rem;text-align:center}}
</style>
</head>
<body data-prog="{S.PROG}">
<div class="ix">
  <div class="ix-top"><a class="brand" href="index.html" style="text-decoration:none;color:var(--text)"><span class="logo">{S.LOGO}</span><span>{html.escape(F['nom'])}</span></a>
  <button class="icon-btn" type="button" aria-label="Mavzu rangini almashtirish" onclick="var r=document.documentElement,t=r.getAttribute('data-theme')==='light'?'dark':'light';r.setAttribute('data-theme',t);try{{localStorage.setItem('{S.PREFIKS}26:theme',t)}}catch(e){{}}">◐</button></div>
  <header class="ix-hero">
    <span class="kicker">Interaktiv darslik · {S.KICKER}</span>
    <h1>{html.escape(F['nom'])}</h1>
    <p>{S.HERO_MATN}</p>
    {getattr(S, 'HERO_QOSHIMCHA', '')}
    <div class="ix-stats"><span class="chip">:ik-mikrofon: <b>{nm}</b> ma’ruza</span><span class="chip">{':ik-tekshir:' if K.lab else ':ik-asbob:'} <b>{na}</b> {K.NOM['a']}</span>{lab_chip}<span class="chip">:ik-vaqt: {html.escape(F.get('soat', ''))}</span><span class="chip">:ik-ok: Tayyor darslar: <b>{tayyor} / {len(hammasi)}</b></span></div>
  </header>
  <h2>Darslik qanday ishlaydi?</h2>
  <div class="feat">{feat}</div>
  <h2>Darslar xaritasi</h2>
  {mods}
  <h2>Fan dasturi haqida</h2>
  <div class="table-wrap"><table>
    <tr><th>Fan</th><td>{html.escape(F['nom'])} ({html.escape(F.get('kod', ''))})</td></tr>
    <tr><th>Asos qilingan dastur</th><td>{html.escape(F.get('yonalish', ''))}, {html.escape(F.get('shakl', ''))}, {html.escape(F.get('kurs', ''))}, {html.escape(F.get('semestr', ''))}, {F.get('kredit', '')} kredit</td></tr>
    <tr><th>Hajmi</th><td>{html.escape(F.get('soat', ''))}</td></tr>
    <tr><th>Mavzular</th><td>{getattr(K.k, "DASTUR_IZOH", "Dars nomlari, reja bandlari va ketma-ketligi tasdiqlangan fan dasturidan so‘zma-so‘z olingan.")}</td></tr>
  </table></div>
  {mos_html}
  <p class="foot2">© 2026 Hakimov Bahtiyorjon Muzaffar o‘g‘li · Andijon davlat universiteti, «Kompyuter injiniringi» kafedrasi · Materiallar mualliflik huquqi bilan himoyalangan.<br><a href="https://eduhakimov.github.io/" rel="author">:ik-uy: Bosh sahifa · eduhakimov.github.io</a></p>
</div>
</body>
</html>
"""

def sayt_js(K):
    s = oqi(os.path.join(DV, "sayt.shablon.js"))
    nom = K.k.FAN["nom"]
    s = s.replace('"Dasturlash asoslari" kursi', '"%s" kursi' % nom, 1)
    s = s.replace('asl: "https://eduhakimov.github.io/dasturlash/"', 'asl: "%s"' % K.asl)
    s = s.replace('forum: "dasturlash-vazifalari"', 'forum: "%s-vazifalari"' % K.slug)
    s = s.replace('rolNomi: "Dasturlash asoslari"', 'rolNomi: "%s"' % nom)
    s = s.replace('“Dasturlash asoslari” kursi', '“%s” kursi' % nom)
    s = s.replace('(mz ? "-ma’ruza" : "-amaliy mashg‘ulot")', '(mz ? "-ma’ruza" : "-%s")' % K.NOM["a"])
    s = s.replace('(mz ? "-maruza" : "-amaliy")', '(mz ? "-maruza" : "-%s")' % ("lab" if K.lab else "amaliy"))
    s = s.replace('tillar: ["uz"]', 'tillar: %s' % json.dumps(["uz"] + K.tillar))
    s = s.replace('tur3: null', 'tur3: %s' % ('{ post: "-laboratoriya ishi", fayl: "-lab" }' if K.lab3 else "null"))
    # emojisiz interfeys + tashqi havolalar yangi oynada (foydalanuvchi qoidalari)
    return s + "\n" + oqi(os.path.join(DV, "ikon.js")) + "\n" + oqi(os.path.join(DV, "tashqi.js")) + "\n" + oqi(os.path.join(DV, "asboblar.js"))  # taqdimot rejimi, to‘liq ekran (dars-asboblari sessiyasi)

sys.path.insert(0, os.path.join(DV, "tarjima"))
import til as TIL  # ko'p tillilik (tarjima/til.py)

def hreflang(K, h, rel):
    """O'zbekcha sahifa <head> iga boshqa tillardagi nusxalar havolasi."""
    if not K.tillar: return h
    rel = "" if rel == "index.html" else rel
    l = '<link rel="alternate" hreflang="uz" href="%s%s">' % (K.asl, rel) + "".join(
        '<link rel="alternate" hreflang="%s" href="%s%s/%s">' % (t, K.asl, t, rel) for t in K.tillar) + '<link rel="alternate" hreflang="x-default" href="%s%s">' % (K.asl, rel)
    return h.replace("</head>", l + "\n</head>", 1)

def til_sahifa(K, til, rel, kod):
    """Qurilgan o'zbekcha sahifadan <site>/<til>/<rel> tarjimasini yasaydi; yo'li qaytadi."""
    h = oqi(os.path.join(K.sayt, rel))
    y, yoq = TIL.sahifa_tarjima(h, til, TIL.lug(K.slug, kod, til))
    q = "" if rel == "index.html" else rel
    y = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="%s%s/%s">' % (K.asl, til, q), y, count=1)
    y = y.replace('href="https://eduhakimov.github.io/" rel="author"', 'href="https://eduhakimov.github.io/?lang=%s" rel="author"' % til)
    p = os.path.normpath(os.path.join(K.sayt, til, rel))
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8").write(y)
    if yoq: print("   %s/%s: tarjimasiz matn %d" % (til, rel, yoq))
    return p

def main():
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) < 2: print(__doc__); return 1
    K = Kurs(sys.argv[1]); hammasi = K.royxat()
    os.makedirs(K.sayt, exist_ok=True)
    for p in K.PAPKA.values(): os.makedirs(os.path.join(K.sayt, p), exist_ok=True)
    pyv = hashlib.md5(open(os.path.join(DV, "py.js"), "rb").read()).hexdigest()[:8]
    faqat = [a.lower() for a in sys.argv[2:]]
    jami = 0; kerak = set()
    for L in hammasi:
        kod = "%s%02d" % (L["k"], L["n"])
        if faqat and kod not in faqat: continue
        if not os.path.exists(L["manba"]): continue
        try: out, xatolar = dars_html(K, L, hammasi, pyv)
        except Exception as e: print("XATO", kod, e); jami += 1; continue
        p = os.path.join(K.sayt, K.PAPKA[L["k"]], L["fayl"]); kerak.add(p)
        out = hreflang(K, out, K.PAPKA[L["k"]] + "/" + L["fayl"])
        open(p, "w", encoding="utf-8").write(out)
        print("✓", K.PAPKA[L["k"]] + "/" + L["fayl"], "%d KB" % (len(out.encode()) // 1024), ("  ⚠ " + "; ".join(xatolar)) if xatolar else "")
        for til in K.tillar:
            kerak.add(til_sahifa(K, til, K.PAPKA[L["k"]] + "/" + L["fayl"], kod))
        jami += len(xatolar)
    if not faqat:
        for k, p in K.PAPKA.items():
            for f in os.listdir(os.path.join(K.sayt, p)):
                fp = os.path.join(K.sayt, p, f)
                if f.endswith(".html") and fp not in kerak: os.remove(fp); print("o‘chirildi:", f)
        open(os.path.join(K.sayt, "index.html"), "w", encoding="utf-8").write(hreflang(K, index_html(K, hammasi), "index.html"))
        for til in K.tillar:
            til_sahifa(K, til, "index.html", "index")
            open(os.path.join(K.sayt, til, "py.js"), "w", encoding="utf-8").write(TIL.js_tarjima(oqi(os.path.join(DV, "py.js")), til))
            for p in K.PAPKA.values():
                d = os.path.join(K.sayt, til, p)
                for f in (os.listdir(d) if os.path.isdir(d) else []):
                    fp = os.path.normpath(os.path.join(d, f))
                    if f.endswith(".html") and fp not in kerak: os.remove(fp); print("o‘chirildi:", til + "/" + f)
        open(os.path.join(K.sayt, "sayt.js"), "w", encoding="utf-8").write(sayt_js(K))
        shutil.copyfile(os.path.join(DV, "py.js"), os.path.join(K.sayt, "py.js"))
        open(os.path.join(K.sayt, "LICENSE.txt"), "w", encoding="utf-8").write("(c) 2026 Hakimov Bahtiyorjon Muzaffar o'g'li. Barcha huquqlar himoyalangan.\n\"%s\" interaktiv darslari mualliflik huquqi bilan himoyalangan. Materiallar faqat shaxsiy o'rganish uchun.\nRuxsatsiz ko'chirish, qayta joylash, tarqatish va tijoriy foydalanish taqiqlanadi.\n" % K.k.FAN["nom"])
        open(os.path.join(K.sayt, "robots.txt"), "w", encoding="utf-8").write("User-agent: *\nAllow: /\nSitemap: %ssitemap.xml\n" % K.asl)
        urls = [K.asl] + [K.asl + K.PAPKA[x["k"]] + "/" + x["fayl"] for x in hammasi if os.path.exists(x["manba"])]
        urls += [u.replace(K.asl, K.asl + til + "/", 1) for til in K.tillar for u in list(urls)]
        open(os.path.join(K.sayt, "sitemap.xml"), "w", encoding="utf-8").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join("  <url><loc>%s</loc></url>\n" % u for u in urls) + "</urlset>\n")
        print("index.html, sayt.js, py.js, sitemap.xml tayyor." + (" Tillar: " + ", ".join(K.tillar) if K.tillar else ""))
    print("Ogohlantirishlar:", jami)
    return 0

if __name__ == "__main__":
    sys.exit(main())
