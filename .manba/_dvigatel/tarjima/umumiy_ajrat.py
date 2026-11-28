# -*- coding: utf-8 -*-
"""Dvigatelning umumiy (barcha kurslarda takrorlanadigan) matnlarini topadi -> umumiy_uz.json (tarjima uchun).
Mezon: matn kamida 5 ta kursda va o'sha kurslar sahifalarining kamida 60 foizida uchraydi; py.js satrlari ham qo'shiladi."""
import glob, json, os, re, sys, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import matn

SAYT = "D:/Bahtiyor/Saytlar"
BU = os.path.dirname(os.path.abspath(__file__))
kurslar = [os.path.basename(os.path.dirname(p)) for p in glob.glob(SAYT + "/_kurslar/*/kurs.py")]
nechta_kurs = collections.Counter()
ulush = collections.defaultdict(list)
for k in kurslar:
    fayllar = glob.glob("%s/%s/[123]_*/*.html" % (SAYT, k)) + ["%s/%s/index.html" % (SAYT, k)]
    fayllar = [f for f in fayllar if os.path.exists(f)]
    if not fayllar:
        continue
    sana = collections.Counter()
    for f in fayllar:
        h = open(f, encoding="utf-8").read()
        for t in set(matn.niqobla(x["t"])[0] for x in matn.ajrat(h)):
            sana[t] += 1
    for t, c in sana.items():
        nechta_kurs[t] += 1
        ulush[t].append(c / len(fayllar))
umumiy = sorted(t for t, n in nechta_kurs.items() if n >= 5 and sorted(ulush[t])[len(ulush[t]) // 2] >= 0.6)
# py.js satrlari (alohida fayl, har tilga tarjima qilingan nusxasi yoziladi)
pj = open(os.path.join(os.path.dirname(BU), "py.js"), encoding="utf-8").read()
segs = []
matn.KOD_FAYL = matn.kod_sozlari("<script>" + pj + "</script>")
matn.js_satrlar(pj, 0, len(pj), segs)
pyjs = sorted(set(matn.niqobla(x["t"])[0] for x in segs))
hammasi = sorted(set(umumiy) | set(pyjs))
json.dump({str(i): t for i, t in enumerate(hammasi)}, open(os.path.join(BU, "umumiy_uz.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print("kurslar:", len(kurslar), "umumiy sahifa matni:", len(umumiy), "py.js:", len(pyjs), "jami:", len(hammasi))
