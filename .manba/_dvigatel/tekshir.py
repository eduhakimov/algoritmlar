# -*- coding: utf-8 -*-
"""Dars faylidagi kod topshiriqlarini mahalliy Python bilan tekshiradi.

Foydalanish:  python -I tekshir.py darslar/a05.html [darslar/a06.html ...]
Har bir <div class="w-py"> uchun:
  * yechim (script.yechim) barcha testlardan (script.testlar) o'tishi kerak;
  * kod (script.kod) va yechim sintaksis jihatdan to'g'ri bo'lishi kerak (data-bug bo'lsa, kod tekshirilmaydi);
  * JSON bloklar to'g'ri bo'lishi kerak.
Brauzerdagi semantika: input("taklif") — taklif matni chiqishga yoziladi, kiritilgan qiymat chiqishga yozilmaydi.
turtle/tkinter/numpy ishlatuvchi kodlar faqat sintaksis bo'yicha tekshiriladi.
"""
import sys, re, json, subprocess, html, textwrap, os, tempfile

def dedent(s):
    s = re.sub(r"^\s*\n", "", s).rstrip()
    return textwrap.dedent(s)

def norm(s):
    return "\n".join(l.rstrip() for l in s.replace("\r", "").split("\n")).rstrip("\n")

ISH = tempfile.mkdtemp(prefix="da_tekshir_")  # fayl yozuvchi yechimlar shu yerda ishlaydi

def ishgatush(kod, stdin):
    with tempfile.NamedTemporaryFile("w", suffix=".py", delete=False, encoding="utf-8") as f:
        f.write(kod); fn = f.name
    try:
        r = subprocess.run([sys.executable, "-I", "-X", "utf8", fn], cwd=ISH, input=stdin, capture_output=True, text=True, encoding="utf-8", timeout=10,
                           env=dict(os.environ, PYTHONIOENCODING="utf-8"))
        return r.stdout, r.stderr
    except subprocess.TimeoutExpired:
        return "", "TIMEOUT (cheksiz sikl?)"
    finally:
        os.unlink(fn)

def main(fayllar):
    sys.stdout.reconfigure(encoding="utf-8")
    jami_xato = 0
    for fp in fayllar:
        src = open(fp, encoding="utf-8").read()
        print("==", fp)
        m = re.match(r"\s*<!--meta\s*(\{.*?\})\s*-->", src, re.S)
        if not m: print("  ✕ meta bloki yo‘q"); jami_xato += 1
        else:
            try: json.loads(m.group(1))
            except Exception as e: print("  ✕ meta JSON xato:", e); jami_xato += 1
        for jm in re.finditer(r'<script type="application/json"[^>]*>(.*?)</script>', src, re.S):
            try: json.loads(jm.group(1))
            except Exception as e: print("  ✕ JSON xato:", e, "…", jm.group(1)[:90].strip()); jami_xato += 1
        for i, wm in enumerate(re.finditer(r'<div class="w-(py|trace)"([^>]*)>(.*?)</div>', src, re.S), 1):
            tur, attrs, ich = wm.groups()
            tm = re.search(r'data-title="([^"]*)"', attrs); nom = html.unescape(tm.group(1)) if tm else "#%d" % i
            km = re.search(r'<script type="text/plain" class="kod">(.*?)</script>', ich, re.S)
            ym = re.search(r'<script type="text/plain" class="yechim">(.*?)</script>', ich, re.S)
            tsm = re.search(r'<script type="application/json" class="testlar">(.*?)</script>', ich, re.S)
            kod = dedent(km.group(1)) if km else ""
            maxsus = re.search(r"^\s*(import|from)\s+(turtle|tkinter|numpy|pygame|PyQt5|matplotlib)", kod + (ym.group(1) if ym else ""), re.M)
            if "data-bug" not in attrs:
                try: compile(kod, "<kod>", "exec")
                except SyntaxError as e: print("  ✕ [%s] kodda sintaksis xatosi: %s (agar ataylab bo‘lsa, data-bug qo‘shing)" % (nom, e)); jami_xato += 1
            if tur == "trace" and not maxsus:
                sd = html.unescape(re.search(r'data-stdin="([^"]*)"', attrs).group(1)).replace("\\n", "\n") + "\n" if 'data-stdin="' in attrs else ""
                o, e = ishgatush(kod, sd)
                if e.strip(): print("  ✕ [%s] vizualizator kodi xato beradi: %s" % (nom, e.strip().splitlines()[-1])); jami_xato += 1
            if not tsm: continue
            if not ym: print("  ✕ [%s] testlar bor, lekin yechim yo‘q" % nom); jami_xato += 1; continue
            yech = dedent(ym.group(1))
            if maxsus: print("  • [%s] maxsus kutubxona — testlar brauzerda tekshiriladi" % nom); continue
            testlar = json.loads(tsm.group(1))
            ok = 0
            for t in testlar:
                o, e = ishgatush(yech, t.get("in", "") + "\n")
                if e.strip():
                    print("  ✕ [%s] yechim xato berdi (%s): %s" % (nom, t.get("nom", t.get("in")), e.strip().splitlines()[-1])); jami_xato += 1; continue
                if "bor" in t:
                    good = all(x in norm(o) for x in t["bor"])
                else:
                    good = norm(o) == norm(t["out"])
                if good: ok += 1
                else:
                    print("  ✕ [%s] test «%s»: kutilgan %r, yechim chiqardi %r" % (nom, t.get("nom", t.get("in", "")), t.get("out", t.get("bor")), norm(o))); jami_xato += 1
            print("  ✓ [%s] %d/%d test" % (nom, ok, len(testlar)))
        # --- w-sql: baza va yechim SQLite'da xatosiz bajarilishi kerak ---
        import sqlite3
        for i, wm in enumerate(re.finditer(r'<div class="w-sql"([^>]*)>(.*?)</div>', src, re.S), 1):
            attrs, ich = wm.groups()
            tm = re.search(r'data-title="([^"]*)"', attrs); nom = html.unescape(tm.group(1)) if tm else "sql#%d" % i
            def ol(cls):
                m2 = re.search(r'<script type="text/plain" class="%s">(.*?)</script>' % cls, ich, re.S)
                return dedent(m2.group(1)) if m2 else None
            baza, kod, yech = ol("baza") or "", ol("kod") or "", ol("yechim")
            for nomi, sorov in (("kod", kod), ("yechim", yech)):
                if sorov is None or (nomi == "kod" and "data-bug" in attrs): continue
                try:
                    con = sqlite3.connect(":memory:"); con.executescript(baza)
                    if sorov.strip(): con.executescript(sorov)
                except Exception as e:
                    if nomi == "kod" and yech is not None: continue  # topshiriq shabloni to'liq bo'lmasligi mumkin
                    print("  ✕ [%s] SQL %s xato: %s" % (nom, nomi, e)); jami_xato += 1
            dt = re.search(r'data-tekshir="([^"]*)"', attrs)
            if yech is not None:
                try:
                    con = sqlite3.connect(":memory:"); con.executescript(baza); con.executescript(yech)
                    if dt: con.execute(html.unescape(dt.group(1))).fetchall()
                    print("  ✓ [%s] SQL yechim ishlaydi" % nom)
                except Exception as e:
                    print("  ✕ [%s] SQL yechim/tekshiruv xato: %s" % (nom, e)); jami_xato += 1
    print("JAMI XATOLAR:", jami_xato)
    return jami_xato

if __name__ == "__main__":
    sys.exit(1 if main(sys.argv[1:]) else 0)
