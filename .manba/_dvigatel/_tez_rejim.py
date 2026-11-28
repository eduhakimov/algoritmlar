# -*- coding: utf-8 -*-
# data-tez: kuzatuvsiz (sys.settrace'siz) tezkor rejim — katta hajmli tezlik namoyishlari uchun.
for p in (r"D:/Bahtiyor/Saytlar/_kurslar/_dvigatel/py.js", r"D:/Bahtiyor/Saytlar/dasturlash/py.js"):
    s = open(p, encoding="utf-8").read()
    if "data-tez" in s:
        print(p, "allaqachon"); continue
    rep = [
        ("        sys.settrace(_iz)\n", "        if rejim != \"tez\": sys.settrace(_iz)\n"),
        ('      var r = fn(kod, opts.iz ? "iz" : "oddiy");', '      var r = fn(kod, opts.iz ? "iz" : (opts.tez ? "tez" : "oddiy"));'),
        ("      ishgaTushir(ctx, ed.get()).then(function (r) {", "      ishgaTushir(ctx, ed.get(), { tez: w.hasAttribute(\"data-tez\") }).then(function (r) {"),
        ("        ishgaTushir(buf, kod).then(function (r) {", "        ishgaTushir(buf, kod, { tez: w.hasAttribute(\"data-tez\") }).then(function (r) {"),
    ]
    for a, b in rep:
        assert s.count(a) == 1, (p, a)
        s = s.replace(a, b)
    s = s.replace(" *   <div class=\"w-trace\"", " *   data-tez — kuzatuvsiz tezkor rejim (katta tezlik namoyishlari; cheksiz sikl ushlanmaydi)\n *   <div class=\"w-trace\"", 1)
    open(p, "w", encoding="utf-8").write(s)
    print(p, "ok")
