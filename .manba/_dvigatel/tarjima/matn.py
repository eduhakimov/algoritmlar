# -*- coding: utf-8 -*-
"""
Dars HTML faylidan tarjima qilinadigan matnni ajratish va tarjimani joyiga qo'yish.

  python matn.py ajrat  <dars.html> <chiqish.json>
  python matn.py yig    <dars.html> <tarjima.json> <til> <chiqish.html>

Ajratiladi:
  h — HTML matni (inline teglar bilan birga: <b>, <em>, <a> ...), <title> ham;
  a — atributlar: title, placeholder, aria-label, alt, data-title, content (meta description);
  j — <script> ichidagi o'zbekcha satrlar ('..', "..", `..`).
<style> va kodning o'zi o'zgarmaydi.
"""
import json
import re
import sys

INLINE = {"b", "i", "em", "strong", "span", "a", "sup", "sub", "code", "kbd", "br", "small",
          "mark", "u", "s", "abbr", "q", "cite", "var", "samp", "wbr", "time", "bdi"}
ATTRS = ("title", "placeholder", "aria-label", "alt", "data-title", "data-tip", "data-hint", "data-desc", "data-toc", "data-sub")
HARF = re.compile(r"[A-Za-zА-Яа-яЁёЎўҚқҒғҲҳ]")
UZ_BELGI = re.compile(r"[‘’ʻʼ'`]|o‘|g‘|sh|ch|\b(va|bilan|uchun|emas|bu|bor|yo‘q|qiling|bosing)\b", re.I)


def bloklar(s):
    """(boshi, oxiri, tur) — style/script/izoh/oddiy HTML bo'laklari."""
    i, n = 0, len(s)
    pat = re.compile(r"<(style|script)\b[^>]*>|<!--", re.I)
    while i < n:
        m = pat.search(s, i)
        if not m:
            yield i, n, "html"
            return
        if m.start() > i:
            yield i, m.start(), "html"
        if m.group(0) == "<!--":
            e = s.find("-->", m.end())
            e = n if e < 0 else e + 3
            yield m.start(), e, "izoh"
            i = e
            continue
        tag = m.group(1).lower()
        e = re.compile(r"</%s\s*>" % tag, re.I).search(s, m.end())
        e_end = n if not e else e.start()
        yield m.start(), m.end(), "teg"
        ochuvchi = m.group(0).lower()
        if tag == "script" and ("text/plain" in ochuvchi or "testlar" in ochuvchi):
            tag = "kod"  # dastur kodi, yechim, test kirish/chiqishi — o'zgarmaydi (tarjima testlarni buzmasin)
        yield m.end(), e_end, tag
        if e:
            yield e.start(), e.end(), "teg"
        i = n if not e else e.end()


# ---------------- HTML matn bo'laklari ----------------
# teg ichidagi qo'shtirnoqli qiymatda ">" bo'lishi mumkin (data-desc="a -> b"); yopilmagan qo'shtirnoq bo'lsa — eski usul
TOK = re.compile(r"""<!--.*?-->|<[a-zA-Z/!](?:"[^"]*"|'[^']*'|[^'">])*>|<[^>]+>|[^<]+""", re.S)


def html_segmentlar(s, a, b, out):
    qism = s[a:b]
    run = []  # (start, end, is_text)

    def yop():
        if not run:
            return
        # chetlardagi inline teglarni (ochilish/yopilish juftligi buzilmasligi uchun) qoldiramiz
        st, en = run[0][0], run[-1][1]
        matn = s[st:en]
        if HARF.search(re.sub(r"<[^>]+>|&[a-z#0-9]+;", "", matn)):
            # boshidagi va oxiridagi bo'sh joyni tashqarida qoldiramiz
            l = len(matn) - len(matn.lstrip())
            r = len(matn) - len(matn.rstrip())
            out.append({"k": "h", "s": st + l, "e": en - r, "t": matn.strip()})
        run.clear()

    for m in TOK.finditer(qism):
        st, en = a + m.start(), a + m.end()
        t = m.group(0)
        if t.startswith("<"):
            if t.startswith("<!--"):
                yop()
                continue
            nm = re.match(r"</?\s*([a-zA-Z0-9]+)", t)
            nom = nm.group(1).lower() if nm else ""
            # atributlar
            for am in re.finditer(r'\s(%s)\s*=\s*("([^"]*)"|\'([^\']*)\')' % "|".join(ATTRS), t, re.I):
                val = am.group(3) if am.group(3) is not None else am.group(4)
                if val and HARF.search(val):
                    vs = st + am.start(2) + 1
                    out.append({"k": "a", "s": vs, "e": vs + len(val), "t": val})
            if nom == "meta" and re.search(r'name\s*=\s*"(description|og:description|twitter:description)"|property\s*=\s*"og:(title|description)"', t, re.I):
                cm = re.search(r'content\s*=\s*"([^"]*)"', t)
                if cm and HARF.search(cm.group(1)):
                    out.append({"k": "a", "s": st + cm.start(1), "e": st + cm.end(1), "t": cm.group(1)})
            if nom in INLINE:
                if run or not t.startswith("</"):
                    run.append((st, en, False))
                continue
            yop()
        else:
            run.append((st, en, True))
    yop()


def tozala_run(s, seg):
    """Bo'lak boshida yopuvchi yoki oxirida ochuvchi inline teg qolsa — tashqariga chiqaramiz."""
    t = s[seg["s"]:seg["e"]]
    while True:
        m = re.match(r"\s*</[^>]+>\s*", t)
        if not m:
            break
        seg["s"] += m.end(); t = t[m.end():]
    while True:
        m = re.search(r"\s*<(?!/)[^>]*>\s*$", t)
        if not m or not t[:m.start()].strip():
            break
        if re.match(r"\s*<br", m.group(0)):
            break
        seg["e"] -= len(t) - m.start(); t = t[:m.start()]
    seg["t"] = t


# ---------------- JS satrlari ----------------
def js_satrlar(s, a, b, out):
    i = a
    prev = ""  # oxirgi muhim belgi (regex aniqlash uchun)
    while i < b:
        c = s[i]
        if c == "/" and s[i:i + 2] == "//":
            j = s.find("\n", i)
            i = b if j < 0 or j > b else j
            continue
        if c == "/" and s[i:i + 2] == "/*":
            j = s.find("*/", i + 2)
            i = b if j < 0 else j + 2
            continue
        if c == "/" and (prev == "" or prev in "(,=:[!&|?{};+-*%<>~^" or re.search(r"(return|typeof|case)\s*$", s[max(a, i - 10):i])):
            # regex literal
            j = i + 1
            klass = False
            while j < b:
                ch = s[j]
                if ch == "\\":
                    j += 2; continue
                if ch == "[":
                    klass = True
                elif ch == "]":
                    klass = False
                elif ch == "/" and not klass:
                    break
                elif ch == "\n":
                    break
                j += 1
            j += 1
            while j < b and s[j].isalpha():
                j += 1
            i = j; prev = "a"
            continue
        if c in "'\"`":
            j = i + 1
            depth = 0
            while j < b:
                ch = s[j]
                if ch == "\\":
                    j += 2; continue
                if c == "`" and s[j:j + 2] == "${":
                    # ${ ... } ichini o'tkazib yuboramiz (ichki satrlar bilan)
                    k = j + 2; d = 1
                    while k < b and d:
                        if s[k] in "'\"`":
                            q = s[k]; k += 1
                            while k < b and s[k] != q:
                                k += 2 if s[k] == "\\" else 1
                        elif s[k] == "{":
                            d += 1
                        elif s[k] == "}":
                            d -= 1
                        k += 1
                    j = k; continue
                if ch == c:
                    break
                if ch == "\n" and c != "`":
                    break
                j += 1
            ichi = s[i + 1:j]
            if tarjimami(ichi) or ichi in umumiy_kalit() or (yorliq_kontekst(s, a, i) and yorliqmi(ichi)) or (not kalitmi(s, a, i, j) and xabarmi(ichi)):
                out.append({"k": "j", "s": i + 1, "e": j, "t": ichi, "q": c})
            i = j + 1; prev = "a"
            continue
        if not c.isspace():
            prev = c if not (c.isalnum() or c in "_$") else "a"
        i += 1


_LUGAT = None
_UMUMIY_KALIT = None


def umumiy_kalit():
    """Dvigatelning umumiy matnlari (umumiy_uz.json) — JS satri aynan shunday bo'lsa, doim ajratiladi ('Bajardim')."""
    global _UMUMIY_KALIT
    if _UMUMIY_KALIT is None:
        import os
        f = os.path.join(os.path.dirname(os.path.abspath(__file__)), "umumiy_uz.json")
        try:
            uz = json.load(open(f, encoding="utf-8"))
            en = json.load(open(f.replace("umumiy_uz", "umumiy_en"), encoding="utf-8"))
            # faqat haqiqatan tarjima qilingan qisqa matnlar (kod bo'laklari umumiyda o'zgarishsiz turadi)
            _UMUMIY_KALIT = {v for i, v in uz.items() if "⟦" not in v and "\n" not in v and len(v) < 200
                             and en.get(i) not in (None, v)}
        except Exception:
            _UMUMIY_KALIT = set()
    return _UMUMIY_KALIT
KOD_FAYL = set()  # joriy fayldagi kod so'zlari: atribut qiymatlari, JS identifikatorlari, taqqoslangan satrlar
DOM_SOZ = set("title div span button input text password change click center enter keydown keyup submit number "
              "checkbox radio select option hidden block flex none auto home end escape tab space backspace delete "
              "arrowup arrowdown arrowleft arrowright shift control alt meta load resize scroll focus blur mousedown "
              "mouseup pointerdown pointerup touchstart dragstart drop dragover canvas img label textarea details summary "
              "smooth instant forwards linear ease".split())


def kod_sozlari(html):
    """Fayldagi kod sifatida ishlatiladigan so'zlar."""
    w = set(DOM_SOZ)
    for a, b, tur in bloklar(html):
        q = html[a:b]
        if tur == "html":
            for v in re.findall(r"""\s[\w\-:]+\s*=\s*"([^"]*)"|\s[\w\-:]+\s*=\s*'([^']*)'""", q):
                for x in (v[0] or v[1]).split():
                    w.add(x)
        elif tur == "script":
            kod = re.sub(r"""'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`[^`]*`""", " ", q)
            w.update(re.findall(r"[A-Za-z_$][\w$]*", kod))
            w.update(re.findall(r"(?:===?|!==?|case)\s*['\"]([^'\"]+)['\"]", q))
            w.update(re.findall(r"['\"]([^'\"]+)['\"]\s*(?:===?|!==?)", q))
            w.update(re.findall(r"['\"]([\w\-]+)['\"]\s*:", q))
    return w


def klass_sozlari(html):
    """<script> ichidagi HTML satrlardagi class="..." qiymatlari (faqat yorliqmi uchun — eski qoidalarga ta'sir qilmaydi)."""
    w = set()
    for a, b, tur in bloklar(html):
        if tur == "script":
            for v in re.findall(r"""class=\\?["']([^"'\\]*)""", html[a:b]):
                w.update(v.split())
    return w


KOD_KLASS = set()
KOD_SOZ = {"ok", "on", "off", "bad", "sel", "btn", "sm", "lg", "fb", "done", "show", "hide", "open", "active", "hidden",
           "true", "false", "null", "none", "auto", "left", "right", "top", "bottom", "row", "col", "card", "glass", "tag",
           "in", "out", "a", "b", "i", "u", "s", "x", "y", "k", "q", "v", "ha", "yo", "lbl", "dark", "light"}


def lugatda(st):
    """Qisqa satr faqat kurs matnida uchraydigan o'zbekcha so'zlardan iboratmi?"""
    global _LUGAT
    if _LUGAT is None:
        import os
        f = os.path.join(os.path.dirname(os.path.abspath(__file__)), "lugat.txt")
        _LUGAT = set(open(f, encoding="utf-8").read().split()) if os.path.exists(f) else set()
    sozlar = re.findall(r"[A-Za-z‘’ʻ']+", st)
    if not sozlar or len(st) > 60 or re.search(r"[<>{}=;()\[\]#.$/\\]", st):
        return False
    if any(w.lower() in KOD_SOZ or w in KOD_FAYL for w in sozlar) and " " not in st.strip():
        return False
    return all(w.lower() in _LUGAT for w in sozlar) and any(len(w) >= 3 for w in sozlar)


YORLIQ_CHAQ = re.compile(r"""(?:\b[A-Za-z_$][\w$]*\(\s*-?[\d.]+\s*,\s*-?[\d.]+\s*,(?:[^()'"`;]|'[^'\n]*'|"[^"\n]*")*|\.textContent\s*=\s*|\.innerText\s*=\s*)$""")


def yorliq_kontekst(s, a, i):
    """Satr SVG/rasm yorlig'i bo'lib chiqadimi: T(x,y,'...'), box(x,y,w,h,'cls','...','...'), el.textContent='...'."""
    return bool(YORLIQ_CHAQ.search(s[max(a, i - 240):i]))


def yorliqmi(t):
    """Chizma yorlig'i (qisqa, kichik harfli bo'lishi mumkin): o'zbekcha so'z bo'lsa tarjima qilinadi."""
    st = t.strip()
    if not HARF.search(st) or len(st) > 120 or re.search(r"[<>{}=;\[\]#$\\]", st):
        return False
    if st in KOD_FAYL or st in KOD_KLASS or st.lower() in KOD_SOZ or st in DOM_SOZ:
        return False  # 'tk', 'sm', 'bx' kabi klass/kalit
    if re.search(r"[‘’ʻʼ]", st):
        return True
    global _LUGAT
    if _LUGAT is None:
        lugatda("")
    if st.lower() in SVG_QIYMAT or re.search(r"[\w-]\(", st) or re.fullmatch(r"[A-Z0-9_\-]{1,5}", st):
        return False  # 'middle', 'bold', 'var(--a)', 'XOR', 'X'
    if re.search(r"\b[A-Za-z]+_[A-Za-z0-9_]+\b|\b(INTEGER|VARCHAR|SELECT|FROM|WHERE|TEXT|NULL)\b", st):
        return False  # kod/SQL bo'lagi: 'reys_id INTEGER'
    sozlar = re.findall(r"[A-Za-z]+", st)
    if not any(len(w) >= 2 for w in sozlar):
        return False
    if " " not in st and re.fullmatch(r"[a-z][a-z0-9\-_]*", st):
        return len(st) >= 4 and st.lower() in _LUGAT  # yakka kichik harfli so'z: faqat kurs lug'atida bo'lsa ('tekshirish')
    return True  # 'Chek', 'Kartadan', 'pul yechish', 't1 tekshir', 'D1 Abonentlar'


def kalitmi(s, a, i, j):
    """Satr obyekt kaliti ({'..': / , '..':) yoki indeks (['..']) — tarjima qilinsa qidiruv buziladi."""
    if re.search(r"console\.\w+\(\s*$", s[max(a, i - 20):i]):
        return True  # konsol xabari — foydalanuvchi ko'rmaydi
    oldin = s[max(a, i - 3):i].rstrip()
    keyin = s[j + 1:j + 4].lstrip()
    if keyin.startswith(":") and oldin[-1:] in ("{", ","):
        return True
    return oldin[-1:] == "[" and keyin.startswith("]")


def xabarmi(t):
    """Xabar bo'lagi (qo'shiladigan qisqa satr): 'Protsessor Soket-', '. Protsessor ... o‘rnatilmaydi!', '/ byudjet ', 'Montaj PK'.
    Faqat eski qoidalar rad etgan satrlarga qo'shimcha imkoniyat (mavjud bo'laklarni o'zgartirmaydi)."""
    st = t.strip()
    if not HARF.search(st) or len(st) > 300:
        return False
    if st in KOD_FAYL or st in KOD_KLASS or st.lower() in KOD_SOZ or st in DOM_SOZ:
        return False
    if re.search(r"=>|[{}]|==|\$\{|\\n|\w\(|\b[A-Za-z]+_[A-Za-z0-9_]+\b|^(https?:|data:|mailto:)|^\.{0,2}/\S*$|^[.#\[][\w\-]+$|^[.\[][\w\-]", st):
        return False
    if re.search(r"(^|;)\s*[a-z\-]+\s*:\s*[^;]+;|;\s*$", st) and not re.search(r"\b\w*[A-Za-z][‘’ʻ][a-z]\w*\b|\b(va|uchun|bilan|yoki|ta)\b", st):
        return False  # CSS: 'color:red;' / kod oxiri ('Qatiq: 2000 l sut uchun ...; ...' — matn)
    teglar = re.findall(r"</?([a-zA-Z0-9]+)[^>]*>", st)
    if any(x.lower() not in ("b", "i", "em", "strong", "span", "code", "small", "br", "sup", "sub", "u", "mark", "kbd") for x in teglar):
        return False  # murakkab HTML bo'laklari eski qoida bilan ishlanadi
    if re.search(r"<[^>]*$|^[^<]*>", st):
        return False  # yarim teg: '<span class="'
    yalang = re.sub(r"<[^>]+>|:ik-[\w\-]+:", " ", st)
    if not HARF.search(yalang):
        return False
    if re.fullmatch(r"([a-z][\w\-]*|[.#][\w\-]+|[a-z][\w\-]*[.#][\w\-.#]+)([\s>+~,]+([a-z][\w\-]*|[.#][\w\-]+|[a-z][\w\-]*[.#][\w\-.#]+))*", st) and re.search(r"[.#]\w", st):
        return False  # CSS selektor: 'main .sec', 'ul.checklist li'
    sozlar = re.findall(r"[A-Za-z‘’ʻ]+", yalang)
    if all(w in KOD_FAYL or w in KOD_KLASS or w.lower() in KOD_SOZ or w.lower() in DOM_SOZ for w in sozlar) and not any(w.lower() in UZ_YUKLAMA for w in sozlar) and not (t != t.strip() and re.search(r"[.!?]$", st)):
        return False  # 'btn sm', 'card glass'
    if re.search(r"[A-Za-z][‘’ʻ][a-z]", st):
        return True  # o‘rnatilmaydi, g‘ildirak, ma’lumot
    global _LUGAT
    if _LUGAT is None:
        lugatda("")
    if re.match(r"^\s*(#|\(config|[A-Za-z0-9\-]+[>#]\s*$)", t) and not sum(1 for w in sozlar if uzbekcha(w)) >= 2:
        return False  # terminal/CLI: '# show mac', '(config-if)#', 'R1#'
    if all(w.lower() in INGLIZ for w in sozlar):
        return False  # inglizcha dastur chiqishi: 'Mac Address Table', ' for address ', ' down'
    if " " in yalang.strip() and any(len(w) >= 4 and w.lower() in _LUGAT for w in sozlar):
        return True
    if " " in yalang.strip() and any(w.lower() in UZ_YUKLAMA for w in sozlar):
        return True  # '5 va 6', 'ROUND va ROUNDUP'
    if " " in yalang.strip() and re.match(r"[A-Z][a-z‘’ʻ]{2,}", st) and any(uzbekcha(w) or w.lower() in _LUGAT for w in sozlar if len(w) >= 4):
        return True  # ro'yxatdagi nomlar: 'Qovoqli pechene', 'Qatiq 2,5 %'
    # qo'shiladigan bo'lak: ' dan ', ' emas', '; TTL−1; yangi kadr' — chetida bo'sh joy/tinish belgisi bor
    if (t != t.strip() or re.match(r"^[^\w<]", st) or teglar) and sozlar:
        uz = [w for w in sozlar if (w.lower() in _LUGAT or (len(w) >= 4 and uzbekcha(w))) and w.lower() not in SVG_QIYMAT and w.lower() not in CSS_BIRLIK]
        dalil = any(uzbekcha(w) for w in uz) or (uz and all(len(w) >= 4 for w in uz) and not any(w.lower() in INGLIZ for w in sozlar))
        return dalil and len(uz) * 2 >= len(sozlar)
    return False


UZ_YUKLAMA = set("va yoki emas bilan uchun dan ga da ni ning bu ham faqat ball ta marta bo yo endi hali kerak "
                 "bor yoq keyin oldin lekin ammo agar chunki deb esa ichida orqali".split())


def uzbekcha(w):
    """So'z o'zbekcha ekaniga dalil: yuklama/qo'shimcha yoki o'zbekcha harf birikmasi."""
    w = w.lower()
    if w in UZ_YUKLAMA or re.search(r"[‘’ʻ]|q|x|sh|ch|ng$", w):
        return True
    return bool(re.search(r"(lar|ni|ga|da|dan|ning|ish|di|mi|siz|miz|gan|moqda|adi|lik|chi|li)$", w)) and len(w) >= 4


INGLIZ = set("the a an and or not no yes of to in on at for from by with without is are was be been has have had do does "
             "done this that these those it its as if then else true false null none all any new old up down out off "
             "show set get add del delete run start stop end ok error warning info debug name type value size mode "
             "address table port ports vlan mac ip interface network router switch default host hosts server client "
             "status state total available physical memory system manufacturer model driver chip level levels feature "
             "features dedicated shared generic monitor operating diagnostic tool version file files path user users "
             "password login logout open close save load read write input output test tests pass fail failed success "
             "local remote gateway route routes via dynamic static enabled disabled up down config connected".split())


CSS_BIRLIK = set("px em rem vh vw ms deg fr pt cm mm in auto".split())


SVG_QIYMAT = set("middle start end bold normal italic bolder lighter hanging central baseline butt round square "
                 "miter bevel nonzero evenodd white black red green blue gray grey orange yellow purple transparent "
                 "currentcolor inherit initial".split())


# (?>...) — atom guruh: raqamlar qatori bo'linmaydi, shuning uchun halokatli backtracking yo'q (natija avvalgidek)
CSS_QIYMAT = re.compile(r"(?:(?>-?[\d.]+)(?:px|%|em|rem|vh|vw|ms|s|deg|fr)?\s*)+")


def tarjimami(t):
    if not HARF.search(t):
        return False
    st = t.strip()
    # Dvigatel kurslari: JS ichidagi kod qiymatlari (element/klass/kalit nomlari, selektorlar, CSS) tarjima qilinmaydi
    if " " not in st and re.fullmatch(r"[a-z][A-Za-z0-9_.\-/,:;#\[\]=\"'()>*+~]*", st) and not re.search(r"[‘’ʻ]", st):
        return False  # line, circle, variant, ul.checklist, rgba(0,0,0,.2), g0/0, input,select
    if re.fullmatch(r"(&[a-zA-Z#0-9]+;)+", st) or st.startswith(";") or CSS_QIYMAT.fullmatch(st):
        return False  # &amp; | ;background: | -80px 0px -70% 0px
    if "`" in t or re.search(r";\s*\n|\)\s*\{|=>", t):  # noto'g'ri ajratilgan kod bo'lagi
        return False
    if re.fullmatch(r"\(.*:.*\)", st):  # media query
        return False
    if re.match(r"^[.#\[]", st) or "[data-" in st:  # CSS selektor
        return False
    if lugatda(st):
        return True  # o'zbekcha so'zlardan iborat qisqa yozuv ("Raqam", "bir zumda", "Kamida 12 belgi")
    if re.fullmatch(r"[a-z][a-z0-9\-]*(\s+[a-z][a-z0-9\-]*){0,3}", st) and len(st) < 16 and not re.search(r"[‘’ʻ]", st):
        return False  # 'fb ok', 'btn sm' kabi klass nomlari
    yalang = re.sub(r"\$\{[^}]*\}|<[^>]+>", " ", t)
    if not HARF.search(yalang):
        return False
    if re.fullmatch(r"[#.\[]?[\w\-:\[\]=\"'.# >~+*()]*", t) and " " not in t.strip():
        # selektor, id, kalit so'z va hokazo
        return bool(UZ_BELGI.search(t)) and len(t) > 3 and not re.fullmatch(r"[\w\-]+", t)
    if re.fullmatch(r"[\w\-]+", t):
        return False
    if re.match(r"^(https?:|data:|\.{0,2}/|#|mailto:)", t):
        return False
    if re.search(r"^[\w\-]+(\s+[\w\-]+)*$", t) and not re.search(r"[A-Za-z]{2,}\s+[A-Za-z]{2,}", t):
        return False
    # CSS ga o'xshash satrlar
    if re.search(r"^[\w\-]+\s*:\s*[^;]+;", t) or re.fullmatch(r"[\w\-\s.]+", t) and not re.search(r"[a-z]\s[a-z]", t):
        return False
    return True


def ajrat(html):
    global KOD_FAYL, KOD_KLASS
    KOD_FAYL = kod_sozlari(html)
    KOD_KLASS = klass_sozlari(html)
    out = []
    for a, b, tur in bloklar(html):
        if tur == "html":
            html_segmentlar(html, a, b, out)
        elif tur == "script":
            js_satrlar(html, a, b, out)
    for seg in out:
        if seg["k"] == "h":
            tozala_run(html, seg)
    out = [x for x in out if x["t"].strip() and HARF.search(re.sub(r"<[^>]+>", "", x["t"]))]
    # HTML bo'lagi ichida qolgan atributlarni olib tashlaymiz (ustma-ust tushmasin)
    hlar = sorted((x["s"], x["e"]) for x in out if x["k"] == "h")
    import bisect
    starts = [h[0] for h in hlar]

    def ichidami(p):
        i = bisect.bisect_right(starts, p) - 1
        return i >= 0 and hlar[i][0] <= p < hlar[i][1]
    out = [x for x in out if not (x["k"] == "a" and ichidami(x["s"]))]
    out.sort(key=lambda x: x["s"])
    for n, x in enumerate(out):
        x["id"] = n
    return out


NIQOB = re.compile(r"<[^>]*>|\$\{(?:[^{}]|\{[^{}]*\})*\}|&[a-zA-Z#0-9]+;")


def _dollar_oxiri(t, i):
    """t[i:] '${' bilan boshlanadi — mos '}' dan keyingi indeks (ichki satr/backtick'lar hisobga olinadi)."""
    k, d = i + 2, 1
    while k < len(t) and d:
        ch = t[k]
        if ch in "'\"":
            k += 1
            while k < len(t) and t[k] != ch:
                k += 2 if t[k] == "\\" else 1
        elif ch == "`":
            k += 1
            while k < len(t) and t[k] != "`":
                if t[k] == "\\":
                    k += 2; continue
                if t.startswith("${", k):
                    k = _dollar_oxiri(t, k); continue
                k += 1
        elif ch == "{":
            d += 1
        elif ch == "}":
            d -= 1
        k += 1
    return k


def niqobla(t):
    """Teglar, ${...} va &...; larni ⟦1⟧, ⟦2⟧ ... belgilari bilan almashtiradi (tarjimon ularga tegmaydi)."""
    xarita, out, i = [], [], 0
    while i < len(t):
        if t.startswith("${", i):
            j = _dollar_oxiri(t, i)
        else:
            m = re.compile(r"<[^>]*>|&[a-zA-Z#0-9]+;").match(t, i)
            j = m.end() if m else None
        if j:
            # yonma-yon niqoblarni bittaga birlashtiramiz
            if out and out[-1].startswith("⟦") and out[-1].endswith("⟧") and i > 0 and xarita and t[i - len(xarita[-1]):i] == xarita[-1]:
                xarita[-1] += t[i:j]
            else:
                xarita.append(t[i:j]); out.append("⟦%d⟧" % len(xarita))
            i = j
        else:
            out.append(t[i]); i += 1
    return "".join(out), xarita


def niqob_och(t, xarita):
    belgi = re.findall(r"⟦(\d+)⟧", t)
    if sorted(int(x) for x in belgi) != list(range(1, len(xarita) + 1)):
        return None
    return re.sub(r"⟦(\d+)⟧", lambda m: xarita[int(m.group(1)) - 1], t)


def tekshir(seg, tr):
    return tr is not None


def js_qochir(t, q):
    t = t.replace("\r", "")
    if q != "`":
        t = t.replace("\n", "\\n")
        out = []
        i = 0
        while i < len(t):
            ch = t[i]
            if ch == "\\":
                out.append(t[i:i + 2]); i += 2; continue
            if ch == q:
                out.append("\\" + q)
            else:
                out.append(ch)
            i += 1
        return "".join(out)
    # template literal: faqat qochirilmagan ` belgisini
    return re.sub(r"(?<!\\)`", "\\`", t)


def yig(html, segs, tarjima, til, ildiz_qosh="../"):
    xato = []
    parts = []
    last = 0
    for seg in sorted(segs, key=lambda x: x["s"]):
        tr = tarjima.get(str(seg["id"]))
        if tr is None:
            xato.append(("yoq", seg["id"]))
            continue
        _, xarita = niqobla(seg["t"])
        # qochirish faqat tarjimon yozgan matnga (niqob ichidagi kodga emas)
        if seg["k"] == "j":
            tr = js_qochir(tr, seg.get("q", "'"))
        elif seg["k"] == "a":
            tr = tr.replace('"', "&quot;")
        tr = niqob_och(tr, xarita)
        if not tekshir(seg, tr):
            xato.append(("teg", seg["id"]))
            continue
        parts.append(html[last:seg["s"]]); parts.append(tr); last = seg["e"]
    parts.append(html[last:])
    yangi = "".join(parts)
    yangi = re.sub(r'(<html[^>]*?\blang=")[^"]*"', lambda m: m.group(1) + til + '"', yangi, count=1)
    yangi = yangi.replace('src="../sayt.js"', 'src="../' + ildiz_qosh + 'sayt.js"').replace('src="sayt.js"', 'src="' + ildiz_qosh + 'sayt.js"')
    return yangi, xato


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "ajrat":
        # tarjimon uchun: {"id": "niqoblangan matn"}
        h = open(sys.argv[2], encoding="utf-8").read()
        segs = ajrat(h)
        d = {str(x["id"]): niqobla(x["t"])[0] for x in segs}
        json.dump(d, open(sys.argv[3], "w", encoding="utf-8"), ensure_ascii=False, indent=0)
        print(len(segs), sum(len(v) for v in d.values()), {k: sum(1 for x in segs if x["k"] == k) for k in "haj"})
    elif cmd == "yig":
        h = open(sys.argv[2], encoding="utf-8").read()
        segs = ajrat(h)
        tr = json.load(open(sys.argv[3], encoding="utf-8"))
        yangi, xato = yig(h, segs, tr, sys.argv[4])
        open(sys.argv[5], "w", encoding="utf-8").write(yangi)
        print("xato:", len(xato), xato[:10])
