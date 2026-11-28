# -*- coding: utf-8 -*-
"""CSS ::before/::after dagi emoji -> SVG mask ikonka (emojisiz qoida; ikon.js CSS kontentiga yeta olmaydi).
Ikonka yo'llari ikon.js dagi I / LOGO xaritasidan olinadi, shuning uchun sayt bilan bir xil ko'rinadi."""
import os, re, urllib.parse

DV = os.path.dirname(os.path.abspath(__file__))

# emoji -> ikon.js nomi (CSS'da uchraydiganlari)
XARITA = {"⚡": "tez", "🐍": "python", "👾": "toj", "🪙": "tanga", "🛸": "raketa", "🕵": "ayg-oqchi", "🧠": "miya",
          "🏙": "bino", "🧙": "toj", "📱": "telefon", "📦": "quti", "🧩": "pazl", "💡": "yechim", "🎯": "maqsad",
          "🏆": "kubok", "📊": "grafik", "🔒": "qulf", "🧪": "tekshir", "🐞": "xato", "⭐": "yulduz", "🚀": "raketa",
          "🤖": "robot", "📚": "kitob", "🎓": "talaba", "💻": "noutbuk", "🖥": "kompyuter", "🌐": "globus", "🔑": "kalit"}

_yollar = None
def yollar():
    global _yollar
    if _yollar is None:
        s = open(os.path.join(DV, "ikon.js"), encoding="utf-8").read()
        c = re.search(r'var C = "([^"]+)"', s).group(1)
        _yollar = {}
        for m in re.finditer(r'^\s+"?([a-z][a-z-]*)"?: (C \+ )?"([^"]+)",?\s*$', s, re.M):
            _yollar[m.group(1)] = ((c if m.group(2) else "") + m.group(3), m.group(1) == "python")
    return _yollar

def mask(nom):
    d, logo = yollar().get(nom, yollar()["info"])
    if logo:
        svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="%s"/></svg>' % d
    else:
        svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" '
               'stroke-linecap="round" stroke-linejoin="round"><path d="%s"/></svg>' % d)
    url = "url(\"data:image/svg+xml,%s\")" % urllib.parse.quote(svg, safe=" /:=,.-")
    return ('content:"";display:inline-block;width:1em;height:1em;vertical-align:-.15em;background-color:currentColor;'
            '-webkit-mask:%s center/contain no-repeat;mask:%s center/contain no-repeat' % (url, url))

EMOJI = re.compile(r'content:\s*"([\U0001F300-\U0001FAFF☀-⛿⭐][️‍♀♂]*)(\s?)"')

def emojisiz(css):
    def alm(m):
        e = m.group(1).replace("️", "").replace("‍", "")
        nom = XARITA.get(e) or XARITA.get(e[:1])
        if not nom: return 'content:""'
        return mask(nom) + (";margin-right:.35em" if m.group(2) else "")
    return EMOJI.sub(alm, css)
