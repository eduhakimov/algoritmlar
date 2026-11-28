# -*- coding: utf-8 -*-
"""Darsning rasmiy nomi va reja bandlarini chiqaradi (h2 sarlavhalar AYNAN shular bo'lishi kerak).
Foydalanish: python -I reja.py <slug> [m01 a05 ...]   (darslar ko'rsatilmasa — hammasi)"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from qurish import Kurs, amaliy_reja
sys.stdout.reconfigure(encoding="utf-8")
K = Kurs(sys.argv[1]); faqat = [a.lower() for a in sys.argv[2:]]
for L in K.royxat():
    kod = "%s%02d" % (L["k"], L["n"])
    if faqat and kod not in faqat: continue
    print("\n%s — %d-%s (%d soat): %s" % (kod, L["n"], K.NOM[L["k"]], L["soat"], L["title"]))
    for i, p in enumerate(L["plan"] or amaliy_reja(L["title"]), 1):
        print("   %d.%d  %s" % (L["n"], i, p))
mt = getattr(K.k, "MUSTAQIL", [])
if not faqat and mt:
    print("\nMUSTAQIL TA’LIM:"); [print("   %d. (%s soat) %s" % (i, s, t)) for i, (s, t) in enumerate(mt, 1)]
