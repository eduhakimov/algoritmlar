# -*- coding: utf-8 -*-
# Test rejimida stdin'ni mahalliy tekshiruv (tekshir.py: in + "\n") bilan aynan bir xil qilish: in.split("\n") — oxirgi bo'sh qator tashlanmaydi.
for p in (r"D:/Bahtiyor/Saytlar/_kurslar/_dvigatel/py.js", r"D:/Bahtiyor/Saytlar/dasturlash/py.js"):
    s = open(p, encoding="utf-8").read()
    a = 'var buf = { kirish: String(t["in"] || "").split("\\n").filter(function (s, k, a) { return !(k === a.length - 1 && s === ""); }),'
    b = 'var buf = { kirish: String(t["in"] || "").split("\\n"),'
    n = s.count(a)
    s = s.replace(a, b)
    open(p, "w", encoding="utf-8").write(s)
    print(p, n)
