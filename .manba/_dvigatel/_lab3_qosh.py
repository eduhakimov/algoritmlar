# -*- coding: utf-8 -*-
# Uchinchi dars turi: kurs.py da LABORATORIYA ro'yxati bo'lsa — "l" (darslar/l01.html → 3_Laboratoriya_ishlari).
# Shu bilan birga qurish.py dagi emoji belgilar :ik-…: tokenlariga almashtiriladi.
D = r"D:/Bahtiyor/Saytlar/_kurslar/_dvigatel/"

def alm(p, juft):
    s = open(D + p, encoding="utf-8").read()
    for a, b in juft:
        assert s.count(a) >= 1, (p, a)
        s = s.replace(a, b)
    open(D + p, "w", encoding="utf-8").write(s)
    print(p, "ok")

alm("qurish.py", [
    ('''        self.lab = lab
''', '''        self.lab = lab
        self.lab3 = list(getattr(self.k, "LABORATORIYA", []) or [])  # alohida laboratoriya ro'yxati (ixtiyoriy)
        if self.lab3:
            self.PAPKA["l"] = "3_Laboratoriya_ishlari"; self.NOM["l"] = "laboratoriya ishi"; self.TURI["l"] = "Laboratoriya ishi"
'''),
    ('''        for k, data in (("m", self.k.MARUZA), ("a", self.k.AMALIY)):''',
     '''        for k, data in (("m", self.k.MARUZA), ("a", self.k.AMALIY), ("l", self.lab3)):'''),
    ('''    lm = {"id": ("M%02d" if k == "m" else "A%02d") % n, "kind": "maruza" if k == "m" else ("laboratoriya" if K.lab else "amaliy"), "num": n,''',
     '''    lm = {"id": {"m": "M%02d", "a": "A%02d", "l": "L%02d"}[k] % n, "kind": "maruza" if k == "m" else ("laboratoriya" if (K.lab or k == "l") else "amaliy"), "num": n,'''),
    ('''        ic = "🎙" if x["k"] == "m" else ("🔬" if K.lab else "🛠")''',
     '''        ic = ":ik-mikrofon:" if x["k"] == "m" else (":ik-tekshir:" if (K.lab or x["k"] == "l") else ":ik-asbob:")'''),
    ('''    nm = len(K.k.MARUZA); na = len(K.k.AMALIY)''',
     '''    nm = len(K.k.MARUZA); na = len(K.k.AMALIY); nl = len(K.lab3)
    lab_chip = ('<span class="chip">:ik-tekshir: <b>%d</b> laboratoriya ishi</span>' % nl) if nl else ""
    lab_tavsif = (" va %d ta laboratoriya ishi" % nl) if nl else ""'''),
    ('''{nm} ta ma’ruza va {na} ta {K.NOM['a']}. ''', '''{nm} ta ma’ruza, {na} ta {K.NOM['a']}{lab_tavsif}. '''),
    ('''<span class="chip">🎙 <b>{nm}</b> ma’ruza</span><span class="chip">{'🔬' if K.lab else '🛠'} <b>{na}</b> {K.NOM['a']}</span><span class="chip">⏱ {html.escape(F.get('soat', ''))}</span><span class="chip">✅ Tayyor darslar:''',
     '''<span class="chip">:ik-mikrofon: <b>{nm}</b> ma’ruza</span><span class="chip">{':ik-tekshir:' if K.lab else ':ik-asbob:'} <b>{na}</b> {K.NOM['a']}</span>{lab_chip}<span class="chip">:ik-vaqt: {html.escape(F.get('soat', ''))}</span><span class="chip">:ik-ok: Tayyor darslar:'''),
    ('''<span class="chip">📘 <b>{n}-{K.NOM[k]}</b></span>''', '''<span class="chip">:ik-kitob: <b>{n}-{K.NOM[k]}</b></span>'''),
    # sayt.js: 3-papka nomi va post nomi
    ('''    s = s.replace('(mz ? "-maruza" : "-amaliy")', '(mz ? "-maruza" : "-%s")' % ("lab" if K.lab else "amaliy"))''',
     '''    s = s.replace('(mz ? "-maruza" : "-amaliy")', '(mz ? "-maruza" : "-%s")' % ("lab" if K.lab else "amaliy"))
    s = s.replace('tur3: null', 'tur3: %s' % ('{ post: "-laboratoriya ishi", fayl: "-lab" }' if K.lab3 else "null"))'''),
])

alm("sayt.shablon.js", [
    ('''      var m = yol.match(/\\/([12])_[^\\/]+\\/(\\d{2})_[^\\/]*$/);
      if (!m) { return null; }
      var n = parseInt(m[2], 10), mz = m[1] === "1";''',
     '''      var m = yol.match(/\\/([123])_[^\\/]+\\/(\\d{2})_[^\\/]*$/);
      if (!m) { return null; }
      var n = parseInt(m[2], 10), mz = m[1] === "1";
      if (m[1] === "3" && this.tur3) { return { raqam: n, kalit: "l" + n, post: n + this.tur3.post, fayl: n + this.tur3.fayl }; }'''),
    ('''    ichkiRe: /\\/[12]_[^\\/]+\\/\\d{2}_/,
    chuqurRe: /\\/[12]_[^\\/]+\\/[^\\/]*$/,''',
     '''    ichkiRe: /\\/[123]_[^\\/]+\\/\\d{2}_/,
    chuqurRe: /\\/[123]_[^\\/]+\\/[^\\/]*$/,
    // alohida laboratoriya ro'yxati bor kurslarda qurish.py to'ldiradi: { post: "-laboratoriya ishi", fayl: "-lab" }
    tur3: null,'''),
])
