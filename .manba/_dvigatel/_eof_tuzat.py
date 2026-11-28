# -*- coding: utf-8 -*-
# input() kiritish tugaganda (EOF) bo'sh qator chiqarmasin — faqat prompt bo'lsa uning qatorini yopadi (haqiqiy Python kabi).
for p in (r"D:/Bahtiyor/Saytlar/_kurslar/_dvigatel/py.js", r"D:/Bahtiyor/Saytlar/dasturlash/py.js"):
    s = open(p, encoding="utf-8").read()
    a = '    if v is None:\n        sys.stdout.write("\\n")\n        raise EOFError'
    b = '    if v is None:\n        if prompt: sys.stdout.write("\\n")  # faqat so\'rov qatorini yopadi; haqiqiy Python EOF\'da hech narsa chiqarmaydi\n        raise EOFError'
    n = s.count(a)
    s = s.replace(a, b)
    open(p, "w", encoding="utf-8").write(s)
    print(p, n)
