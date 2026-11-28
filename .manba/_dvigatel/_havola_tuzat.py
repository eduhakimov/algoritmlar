# -*- coding: utf-8 -*-
# Havola "[1, 3]." (oxirida nuqta) ham olib tashlansin; MB m02/m03 sarlavhalari tozalansin.
import re
p = r"D:/Bahtiyor/Saytlar/_kurslar/_dvigatel/qurish.py"
s = open(p, encoding="utf-8").read()
a = r'HAVOLA = re.compile(r"\s*\[[\d,;\s–-]+\]\s*$")'
b = r'HAVOLA = re.compile(r"\s*\[[\d,;\s–-]+\]\.?\s*$")'
assert s.count(a) == 1
open(p, "w", encoding="utf-8").write(s.replace(a, b))
for f in ("m02", "m03"):
    q = r"D:/Bahtiyor/Saytlar/_kurslar/malumotlar-bazasi/darslar/%s.html" % f
    t = open(q, encoding="utf-8").read()
    t2 = re.sub(r"(<h2>[^<]*?)\.?\s*\[[\d,;\s–-]+\]\.?(</h2>)", r"\1\2", t)
    open(q, "w", encoding="utf-8").write(t2)
    print(f, t != t2)
