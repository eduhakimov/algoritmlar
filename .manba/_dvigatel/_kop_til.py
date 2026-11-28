# -*- coding: utf-8 -*-
# qurish.py ga ko'p tillilik: hreflang, sayt.js tillari, <site>/<til>/ sahifalari, tarjima qilingan py.js, sitemap.
D = r"D:/Bahtiyor/Saytlar/_kurslar/_dvigatel/"

def alm(p, juft):
    s = open(D + p, encoding="utf-8").read()
    for a, b in juft:
        assert s.count(a) == 1, (p, a[:60])
        s = s.replace(a, b)
    open(D + p, "w", encoding="utf-8").write(s)
    print(p, "ok")

alm("qurish.py", [
    # Kurs: tarjima tillari
    ('''        self.lab3 = list(getattr(self.k, "LABORATORIYA", []) or [])''',
     '''        self.lab3 = list(getattr(self.k, "LABORATORIYA", []) or [])
        self.tillar = TIL.kurs_tillari(slug)  # tarjimasi bor tillar (en/ru/zh)'''),
    # sayt.js: til tanlagich
    ('''    s = s.replace('tur3: null',''',
     '''    s = s.replace('tillar: ["uz"]', 'tillar: %s' % json.dumps(["uz"] + K.tillar))
    s = s.replace('tur3: null','''),
    # main: til sahifalari
    ('''        print("✓", K.PAPKA[L["k"]] + "/" + L["fayl"], "%d KB" % (len(out.encode()) // 1024), ("  ⚠ " + "; ".join(xatolar)) if xatolar else "")''',
     '''        print("✓", K.PAPKA[L["k"]] + "/" + L["fayl"], "%d KB" % (len(out.encode()) // 1024), ("  ⚠ " + "; ".join(xatolar)) if xatolar else "")
        for til in K.tillar:
            kerak.add(til_sahifa(K, til, K.PAPKA[L["k"]] + "/" + L["fayl"], kod))'''),
    ('''        open(os.path.join(K.sayt, "index.html"), "w", encoding="utf-8").write(index_html(K, hammasi))''',
     '''        open(os.path.join(K.sayt, "index.html"), "w", encoding="utf-8").write(hreflang(K, index_html(K, hammasi), "index.html"))
        for til in K.tillar:
            til_sahifa(K, til, "index.html", "index")
            open(os.path.join(K.sayt, til, "py.js"), "w", encoding="utf-8").write(TIL.js_tarjima(oqi(os.path.join(DV, "py.js")), til))
            for p in K.PAPKA.values():
                d = os.path.join(K.sayt, til, p)
                for f in (os.listdir(d) if os.path.isdir(d) else []):
                    fp = os.path.join(d, f)
                    if f.endswith(".html") and fp not in kerak: os.remove(fp); print("o‘chirildi:", til + "/" + f)'''),
    ('''        urls = [K.asl] + [K.asl + K.PAPKA[x["k"]] + "/" + x["fayl"] for x in hammasi if os.path.exists(x["manba"])]''',
     '''        urls = [K.asl] + [K.asl + K.PAPKA[x["k"]] + "/" + x["fayl"] for x in hammasi if os.path.exists(x["manba"])]
        urls += [u.replace(K.asl, K.asl + til + "/", 1) for til in K.tillar for u in list(urls)]'''),
    ('''        print("index.html, sayt.js, py.js, sitemap.xml tayyor.")''',
     '''        print("index.html, sayt.js, py.js, sitemap.xml tayyor." + (" Tillar: " + ", ".join(K.tillar) if K.tillar else ""))'''),
    # dars sahifasiga hreflang
    ('''        p = os.path.join(K.sayt, K.PAPKA[L["k"]], L["fayl"]); kerak.add(p)''',
     '''        p = os.path.join(K.sayt, K.PAPKA[L["k"]], L["fayl"]); kerak.add(p)
        out = hreflang(K, out, K.PAPKA[L["k"]] + "/" + L["fayl"])'''),
    ('''def main():''',
     '''sys.path.insert(0, os.path.join(DV, "tarjima"))
import til as TIL  # ko'p tillilik (tarjima/til.py)

def hreflang(K, h, rel):
    """O'zbekcha sahifa <head> iga boshqa tillardagi nusxalar havolasi."""
    if not K.tillar: return h
    rel = "" if rel == "index.html" else rel
    l = '<link rel="alternate" hreflang="uz" href="%s%s">' % (K.asl, rel) + "".join(
        '<link rel="alternate" hreflang="%s" href="%s%s/%s">' % (t, K.asl, t, rel) for t in K.tillar) + '<link rel="alternate" hreflang="x-default" href="%s%s">' % (K.asl, rel)
    return h.replace("</head>", l + "\\n</head>", 1)

def til_sahifa(K, til, rel, kod):
    """Qurilgan o'zbekcha sahifadan <site>/<til>/<rel> tarjimasini yasaydi; yo'li qaytadi."""
    h = oqi(os.path.join(K.sayt, rel))
    y, yoq = TIL.sahifa_tarjima(h, til, TIL.lug(K.slug, kod, til))
    q = "" if rel == "index.html" else rel
    y = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="%s%s/%s">' % (K.asl, til, q), y, count=1)
    y = y.replace('href="https://eduhakimov.github.io/" rel="author"', 'href="https://eduhakimov.github.io/?lang=%s" rel="author"' % til)
    p = os.path.join(K.sayt, til, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8").write(y)
    if yoq: print("   %s/%s: tarjimasiz matn %d" % (til, rel, yoq))
    return p

def main():'''),
])
