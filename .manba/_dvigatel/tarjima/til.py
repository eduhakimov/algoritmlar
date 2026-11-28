# -*- coding: utf-8 -*-
"""Dvigatel kurslarining ko'p tilli qismi (uz -> en, ru, zh).

Saqlash (har kurs uchun, _kurslar/<slug>/tarjima/):
  ish/<kod>.uz.json      — tarjimon uchun: {"id": "o'zbekcha matn (⟦n⟧ niqoblari bilan)"}  (ajrat yaratadi)
  ish/<kod>.<til>.json   — tarjimon yozadi: xuddi shu id'lar
  lug/<kod>.<til>.json   — qabul qilingan tarjima, MATN bo'yicha: {"o'zbekcha matn": "tarjima"}
Umumiy (dvigatel) matnlari: _dvigatel/tarjima/umumiy_uz.json + umumiy_<til>.json (id bo'yicha, bir marta tarjima).
<kod>: m01, a05, l03, index. Matn bo'yicha saqlangani uchun qayta qurishda (id'lar siljisa ham) tarjima yo'qolmaydi.

Buyruqlar:
  python -I -X utf8 til.py ajrat  <slug>             — tarjima qilinmagan matnlarni ish/*.uz.json ga chiqaradi
  python -I -X utf8 til.py tekshir <slug> <kod> <til> — ish/<kod>.<til>.json ni tekshiradi
  python -I -X utf8 til.py qabul  <slug>             — tekshiruvdan o'tgan ish/*.<til>.json ni lug/ ga qo'shadi
  python -I -X utf8 til.py holat  <slug>             — har til bo'yicha qancha matn tarjima qilingan
"""
import glob, json, os, re, sys

BU = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, BU)
import matn

SAYT = "D:/Bahtiyor/Saytlar"
KURSLAR = SAYT + "/_kurslar"
TILLAR = ("en", "ru", "zh")
NIQOB_RE = re.compile(r"⟦\d+⟧")


def kod_nomi(rel):
    m = re.match(r"([123])_[^/]+/(\d{2})_", rel)
    if not m:
        return "index"
    return {"1": "m", "2": "a", "3": "l"}[m.group(1)] + m.group(2)


def sahifalar(slug):
    """(kod, rel) — qurilgan o'zbekcha sayt sahifalari."""
    B = "%s/%s/" % (SAYT, slug)
    out = []
    for f in sorted(glob.glob(B + "[123]_*/*.html")) + [B + "index.html"]:
        if os.path.exists(f):
            rel = os.path.relpath(f, B).replace(os.sep, "/")
            out.append((kod_nomi(rel), rel))
    return out


_UMUMIY = None


def umumiy():
    """{til: {uz_matn: tarjima}} — dvigatel matnlari."""
    global _UMUMIY
    if _UMUMIY is None:
        _UMUMIY = {t: {} for t in TILLAR}
        p = os.path.join(BU, "umumiy_uz.json")
        uz = json.load(open(p, encoding="utf-8")) if os.path.exists(p) else {}
        for t in TILLAR:
            q = os.path.join(BU, "umumiy_%s.json" % t)
            if os.path.exists(q):
                tr = json.load(open(q, encoding="utf-8"))
                for i, s in uz.items():
                    if i in tr and sorted(NIQOB_RE.findall(s)) == sorted(NIQOB_RE.findall(tr[i])):
                        _UMUMIY[t][s] = tr[i]
    return _UMUMIY


def lug(slug, kod, til):
    p = "%s/%s/tarjima/lug/%s.%s.json" % (KURSLAR, slug, kod, til)
    return json.load(open(p, encoding="utf-8")) if os.path.exists(p) else {}


def kurs_tillari(slug):
    """Tarjimasi bor tillar (kamida bitta lug fayli)."""
    return [t for t in TILLAR if glob.glob("%s/%s/tarjima/lug/*.%s.json" % (KURSLAR, slug, t))]


def topish(s, til, L):
    return L.get(s) if s in L else umumiy()[til].get(s)


def ajrat(slug):
    ish = "%s/%s/tarjima/ish/" % (KURSLAR, slug)
    os.makedirs(ish, exist_ok=True)
    jami = 0
    for kod, rel in sahifalar(slug):
        h = open("%s/%s/%s" % (SAYT, slug, rel), encoding="utf-8").read()
        matnlar = []
        Ls = {t: lug(slug, kod, t) for t in TILLAR}
        for x in matn.ajrat(h):
            s = matn.niqobla(x["t"])[0]
            if s in matnlar:
                continue
            if all(topish(s, t, Ls[t]) is not None for t in TILLAR):
                continue
            matnlar.append(s)
        p = ish + kod + ".uz.json"
        # id barqarorligi: mavjud ish/<kod>.uz.json dagi satrlar (sahifada hali bo'lsa) o'z id'sini saqlaydi,
        # yangi satrlar oxiriga qo'shiladi — tarjimonlarning yarim tayyor fayllari buzilmaydi
        eski = {}
        if os.path.exists(p):
            try:
                eski = json.load(open(p, encoding="utf-8"))
            except Exception:
                eski = {}
        if eski and matnlar:
            hammasi = {matn.niqobla(x["t"])[0] for x in matn.ajrat(h)}
            natija = {i: s for i, s in eski.items() if s in hammasi}
            bor = set(natija.values())
            n = max([int(i) for i in natija] + [-1]) + 1
            for s in matnlar:
                if s not in bor:
                    natija[str(n)] = s; n += 1
            matnlar = list(natija.values())
            json.dump(natija, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
        elif matnlar:
            json.dump({str(i): s for i, s in enumerate(matnlar)}, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
        elif os.path.exists(p):
            os.remove(p)
        jami += sum(len(s) for s in matnlar)
        print("%-6s %4d ta matn" % (kod, len(matnlar)))
    print("JAMI tarjima qilinadigan: %d belgi -> %s" % (jami, ish))


def tekshir(slug, kod, til, chiqar=True):
    ish = "%s/%s/tarjima/ish/" % (KURSLAR, slug)
    uz = json.load(open(ish + kod + ".uz.json", encoding="utf-8"))
    try:
        tr = json.load(open(ish + "%s.%s.json" % (kod, til), encoding="utf-8"))
    except Exception as e:
        if chiqar: print("JSON XATO:", e)
        return False
    xato = []
    for i, t in uz.items():
        if i not in tr:
            xato.append("%s: tarjima yo'q" % i); continue
        if not isinstance(tr[i], str):
            xato.append("%s: satr emas" % i); continue
        if sorted(NIQOB_RE.findall(t)) != sorted(NIQOB_RE.findall(tr[i])):
            xato.append("%s: ⟦n⟧ belgilar mos emas %s -> %s" % (i, NIQOB_RE.findall(t), NIQOB_RE.findall(tr[i])))
    ortiq = [i for i in tr if i not in uz]
    if ortiq:
        xato.append("ortiqcha id: %s" % ortiq[:10])
    if chiqar:
        print(("XATO (%d):\n" % len(xato) + "\n".join(xato[:40])) if xato else "OK %d" % len(uz))
    return not xato


def qabul(slug):
    ish = "%s/%s/tarjima/ish/" % (KURSLAR, slug)
    lg = "%s/%s/tarjima/lug/" % (KURSLAR, slug)
    os.makedirs(lg, exist_ok=True)
    for p in sorted(glob.glob(ish + "*.uz.json")):
        kod = os.path.basename(p)[:-8]
        uz = json.load(open(p, encoding="utf-8"))
        for til in TILLAR:
            q = ish + "%s.%s.json" % (kod, til)
            if not os.path.exists(q):
                continue
            if not tekshir(slug, kod, til, chiqar=False):
                print("%s %s: tekshiruvdan o'tmadi — qabul qilinmadi" % (kod, til)); continue
            tr = json.load(open(q, encoding="utf-8"))
            L = lug(slug, kod, til)
            for i, s in uz.items():
                L[s] = tr[i]
            json.dump(L, open(lg + "%s.%s.json" % (kod, til), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
            print("%s %s: %d ta matn qabul qilindi" % (kod, til, len(uz)))


def holat(slug):
    for til in TILLAR:
        bor = yoq = 0
        for kod, rel in sahifalar(slug):
            h = open("%s/%s/%s" % (SAYT, slug, rel), encoding="utf-8").read()
            L = lug(slug, kod, til)
            for x in matn.ajrat(h):
                if topish(matn.niqobla(x["t"])[0], til, L) is None: yoq += 1
                else: bor += 1
        print("%s: %d / %d matn tarjima qilingan (%d%%)" % (til, bor, bor + yoq, 100 * bor // max(1, bor + yoq)))


# ---------------- qurish (qurish.py chaqiradi) ----------------
def sahifa_tarjima(h, til, L):
    """Qurilgan o'zbekcha sahifa matni -> tarjima qilingan matn; (yangi, topilmadi_soni)."""
    segs = matn.ajrat(h)
    d, yoq = {}, 0
    for x in segs:
        s = matn.niqobla(x["t"])[0]
        tr = topish(s, til, L)
        if tr is None:
            tr = s; yoq += 1
        d[str(x["id"])] = tr
    yangi, xato = matn.yig(h, segs, d, til)
    return yangi, yoq + len(xato)


def js_tarjima(js, til):
    """py.js kabi tashqi JS fayl satrlarini umumiy lug'at bo'yicha tarjima qiladi."""
    segs = []
    matn.KOD_FAYL = matn.kod_sozlari("<script>" + js + "</script>")
    matn.js_satrlar(js, 0, len(js), segs)
    segs.sort(key=lambda x: x["s"])
    parts, last = [], 0
    for x in segs:
        s, xarita = matn.niqobla(x["t"])
        tr = umumiy()[til].get(s)
        if tr is None or tr == s:
            continue
        tr = matn.niqob_och(matn.js_qochir(tr, x.get("q", "'")), xarita)
        if tr is None:
            continue
        parts.append(js[last:x["s"]]); parts.append(tr); last = x["e"]
    parts.append(js[last:])
    return "".join(parts)


def qur(slug, asl=None):
    """Dvigateldan tashqari quriladigan saytlar (masalan, dasturlash) uchun: qurilgan o'zbekcha saytdan
    <site>/<til>/ sahifalari, tarjima qilingan py.js, hreflang, sayt.js tillari va sitemap."""
    B = "%s/%s/" % (SAYT, slug)
    asl = asl or "https://eduhakimov.github.io/%s/" % slug
    tillar = kurs_tillari(slug)
    if not tillar:
        print("tarjima yo'q"); return
    for kod, rel in sahifalar(slug):
        h = open(B + rel, encoding="utf-8").read()
        h = re.sub(r'<link rel="alternate" hreflang="[^"]*" href="[^"]*">', "", h)
        q = "" if rel == "index.html" else rel
        alt = '<link rel="alternate" hreflang="uz" href="%s%s">' % (asl, q) + "".join(
            '<link rel="alternate" hreflang="%s" href="%s%s/%s">' % (t, asl, t, q) for t in tillar) + '<link rel="alternate" hreflang="x-default" href="%s%s">' % (asl, q)
        h = h.replace("</head>", alt + "\n</head>", 1)
        open(B + rel, "w", encoding="utf-8").write(h)
        for til in tillar:
            y, yoq = sahifa_tarjima(h, til, lug(slug, kod, til))
            y = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="%s%s/%s">' % (asl, til, q), y, count=1)
            y = y.replace('href="https://eduhakimov.github.io/" rel="author"', 'href="https://eduhakimov.github.io/?lang=%s" rel="author"' % til)
            p = B + til + "/" + rel
            os.makedirs(os.path.dirname(p), exist_ok=True)
            open(p, "w", encoding="utf-8").write(y)
            if yoq: print("   %s/%s: tarjimasiz matn %d" % (til, rel, yoq))
    if os.path.exists(B + "py.js"):
        pj = open(B + "py.js", encoding="utf-8").read()
        for til in tillar:
            open(B + til + "/py.js", "w", encoding="utf-8").write(js_tarjima(pj, til))
    sj = open(B + "sayt.js", encoding="utf-8").read()
    sj = re.sub(r"tillar: \[[^\]]*\]", "tillar: %s" % json.dumps(["uz"] + tillar), sj, count=1)
    open(B + "sayt.js", "w", encoding="utf-8").write(sj)
    urls = [asl + ("" if r == "index.html" else r) for _, r in sahifalar(slug)]
    urls += [u.replace(asl, asl + t + "/", 1) for t in tillar for u in list(urls)]
    open(B + "sitemap.xml", "w", encoding="utf-8").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join("  <url><loc>%s</loc></url>\n" % u for u in urls) + "</urlset>\n")
    print("%s: tillar %s qurildi" % (slug, ", ".join(tillar)))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    c = sys.argv[1] if len(sys.argv) > 1 else ""
    if c == "ajrat": ajrat(sys.argv[2])
    elif c == "tekshir": sys.exit(0 if tekshir(sys.argv[2], sys.argv[3], sys.argv[4]) else 1)
    elif c == "qabul": qabul(sys.argv[2])
    elif c == "holat": holat(sys.argv[2])
    elif c == "qur": qur(sys.argv[2])
    else: print(__doc__)
