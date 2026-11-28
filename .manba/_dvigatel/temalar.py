# -*- coding: utf-8 -*-
"""Har bir fan uchun o'ziga xos tema.css va sozlama.py ni yaratadi (mavjud bo'lsa, ustidan yozmaydi; --majburan bilan yozadi).
Foydalanish: python -I temalar.py [slug ...] [--majburan]"""
import os, sys
DV = os.path.dirname(os.path.abspath(__file__)); KURSLAR = os.path.dirname(DV)

def gf(*fam):
    return '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?%s&display=swap" rel="stylesheet">' % "&".join("family=" + f for f in fam)

T = {
 "raqamli-texnologiyalar": dict(
   uslub="Smartfon ilovasi — pastel kartochkalar", prefiks="rt", logo="◎", prog="rat", kicker="Raqamli savodxonlik", tema="light",
   chip='<span class="chip">📱 <b>Raqamli ko‘nikmalar</b> · simulyatorlar</span>', maskot="📱", rang="#F7F5F0",
   fonts=gf("Manrope:wght@600;800", "Nunito:wght@400;600;700", "JetBrains+Mono:wght@400;600"), disp='"Manrope"', body='"Nunito"', mono='"JetBrains Mono"',
   dark=dict(accent="#7CB9E8", a2="#FF8A80", rgb="124,185,232", bg="#10151D", bg2="#161D28", text="#EEF2F8", t2="#B4BFCE", muted="#7C889A"),
   light=dict(accent="#2563EB", a2="#F2706A", rgb="37,99,235", bg="#F7F5F0", bg2="#EFEBE2", text="#1A2233", t2="#465068", muted="#7A8296"),
   grad="radial-gradient(900px 420px at 90% -10%,rgba(124,185,232,.20),transparent 60%),radial-gradient(800px 400px at -10% 20%,rgba(154,219,197,.18),transparent 60%)",
   hero="Kompyuter, smartfon, ofis dasturlari, internet, davlat interaktiv xizmatlari va raqamli xavfsizlik — har bir darsda simulyatorlar, o‘yinlar va real hayotiy topshiriqlar bilan.",
   tavsif="Raqamli savodxonlikni simulyatorlar va o‘yinlar orqali o‘rgatuvchi darslik."),
 "algoritmlar": dict(
   uslub="8-bit arkada — retro o‘yin zali", prefiks="al", logo="▲▼", prog="alg", kicker="Algoritmlar · Python", tema="dark",
   chip='<span class="chip">👾 <b>Vizualizatorlar</b> · Python brauzerda</span>', maskot="👾", rang="#101014",
   fonts=gf("Press+Start+2P", "Chakra+Petch:wght@500;700", "IBM+Plex+Sans:wght@400;600", "IBM+Plex+Mono:wght@400;600"), disp='"Chakra Petch"', body='"IBM Plex Sans"', mono='"IBM Plex Mono"',
   dark=dict(accent="#FFEC27", a2="#29ADFF", rgb="255,236,39", bg="#101014", bg2="#18181F", text="#F2F2F7", t2="#B8B8C8", muted="#80808F"),
   light=dict(accent="#C2410C", a2="#0284C7", rgb="194,65,12", bg="#FBF8EF", bg2="#F2EEE1", text="#16161D", t2="#43434F", muted="#777785"),
   grad="linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px) 0 0/24px 24px",
   extra=".kicker,.brand .logo,.hero .num,.mod h3 span{font-family:'Press Start 2P',monospace!important;letter-spacing:0}.kicker{font-size:.62rem!important}",
   hero="Saralash poygalari, graf ustidagi qidiruv, daraxtlar va rekursiya — algoritmlarni ko‘z bilan ko‘rib, Python’da o‘zingiz yozib o‘rganasiz.",
   tavsif="Algoritmlarni animatsiya va brauzerdagi Python bilan o‘rgatuvchi darslik."),
 "iqtisodiyotda-akt": dict(
   uslub="Fintex dashboard — startap ofisi", prefiks="ia", logo="₿", prog="iakt", kicker="Raqamli iqtisodiyot", tema="light",
   chip='<span class="chip">📊 <b>Biznes-keyslar</b> · simulyatorlar</span>', maskot="🪙", rang="#F4F7F5",
   fonts=gf("Space+Grotesk:wght@500;700", "Inter:wght@400;600", "Roboto+Mono:wght@400;600"), disp='"Space Grotesk"', body='"Inter"', mono='"Roboto Mono"',
   dark=dict(accent="#10B981", a2="#F59E0B", rgb="16,185,129", bg="#06140F", bg2="#0B1F18", text="#E9F5EF", t2="#A9C4B8", muted="#6F8C80"),
   light=dict(accent="#047857", a2="#D97706", rgb="4,120,87", bg="#F4F7F5", bg2="#E8EFEB", text="#0F1F19", t2="#3B5249", muted="#6B8079"),
   grad="radial-gradient(900px 420px at 95% -10%,rgba(16,185,129,.14),transparent 60%),radial-gradient(700px 360px at -10% 30%,rgba(245,158,11,.10),transparent 60%)",
   hero="Elektron jadvallar, bulutli xizmatlar, elektron to‘lov va sun’iy intellekt — iqtisodchi va menejer uchun zarur raqamli ko‘nikmalar biznes-keyslar orqali.",
   tavsif="Iqtisodchilar uchun AKT va sun’iy intellektni biznes-keyslar bilan o‘rgatuvchi darslik."),
 "malumotlar-bazasi": dict(
   uslub="Noir detektiv — jinoyat ishi papkasi", prefiks="mb", logo="🗝", prog="mb", kicker="SQL · brauzerda", tema="dark",
   chip='<span class="chip">🔎 <b>SQL</b> · brauzerdagi SQLite</span>', maskot="🕵️", rang="#17130F",
   fonts=gf("Special+Elite", "Source+Serif+4:wght@400;600;700", "Fira+Code:wght@400;600"), disp='"Special Elite"', body='"Source Serif 4"', mono='"Fira Code"',
   dark=dict(accent="#F2C14E", a2="#E2554F", rgb="242,193,78", bg="#17130F", bg2="#201A14", text="#F3EAD8", t2="#C9BBA0", muted="#8F826C"),
   light=dict(accent="#9A3412", a2="#1E3A8A", rgb="154,52,18", bg="#F5ECDA", bg2="#EDE1C8", text="#2A2016", t2="#5A4B38", muted="#8A7A62"),
   grad="radial-gradient(1100px 500px at 50% -20%,rgba(242,193,78,.10),transparent 60%)",
   hero="Har bir dars — yangi «jinoyat ishi»: jadvallar dalil, SQL so‘rov esa tergov. So‘rovlarni shu sahifaning o‘zida yozasiz, natijani avtomatik tekshiruv baholaydi.",
   tavsif="Ma’lumotlar bazasi va SQL’ni detektiv-keyslar va brauzerdagi SQLite bilan o‘rgatuvchi darslik."),
 "veb-dasturlash": dict(
   uslub="Brauzer ichida brauzer — ijodkor studiyasi", prefiks="vb", logo="</>", prog="veb", kicker="HTML · CSS · JS", tema="light",
   chip='<span class="chip">🌐 <b>Jonli muharrir</b> · natija darhol</span>', maskot="🧩", rang="#FAFAFF",
   fonts=gf("Syne:wght@600;800", "DM+Sans:wght@400;600;700", "Fira+Code:wght@400;600"), disp='"Syne"', body='"DM Sans"', mono='"Fira Code"',
   dark=dict(accent="#60A5FA", a2="#F472B6", rgb="96,165,250", bg="#0D0F1A", bg2="#141729", text="#EEF0FF", t2="#B3B8DA", muted="#7C82A8"),
   light=dict(accent="#2563EB", a2="#DB2777", rgb="37,99,235", bg="#FAFAFF", bg2="#F0F1FB", text="#11142A", t2="#41466A", muted="#767BA0"),
   grad="radial-gradient(900px 420px at 100% -10%,rgba(236,72,153,.12),transparent 60%),radial-gradient(800px 420px at -10% 10%,rgba(37,99,235,.12),transparent 60%)",
   hero="HTML, CSS va JavaScript’ni jonli muharrirda yozasiz — natija shu zahoti yonida chiqadi. Darslik oxirida o‘z portfolio saytingiz tayyor bo‘ladi.",
   tavsif="Veb-dasturlashni jonli HTML/CSS/JS muharriri bilan o‘rgatuvchi darslik."),
 "tarmoqlar": dict(
   uslub="Metro xaritasi — paketlar sayohati", prefiks="kt", logo="⇄", prog="net", kicker="Kompyuter tarmoqlari", tema="light",
   chip='<span class="chip">🚇 <b>Paket simulyatorlari</b></span>', maskot="📦", rang="#F8FAFC",
   fonts=gf("Barlow+Condensed:wght@600;700", "Barlow:wght@400;500;600", "JetBrains+Mono:wght@400;600"), disp='"Barlow Condensed"', body='"Barlow"', mono='"JetBrains Mono"',
   dark=dict(accent="#F43F5E", a2="#38BDF8", rgb="244,63,94", bg="#0B1220", bg2="#111A2C", text="#EEF3FB", t2="#AFBACD", muted="#77839A"),
   light=dict(accent="#E11D48", a2="#0284C7", rgb="225,29,72", bg="#F8FAFC", bg2="#EEF2F7", text="#0F172A", t2="#3B4760", muted="#6B7891"),
   grad="linear-gradient(135deg,transparent 0 48%,rgba(225,29,72,.06) 48% 52%,transparent 52%) 0 0/120px 120px",
   extra="h2{text-transform:uppercase;letter-spacing:.02em}",
   hero="Xabaringiz dunyo bo‘ylab qanday «uchadi»? Paketlar metro bekatlari kabi qatlamlardan o‘tadi — topologiya, protokollar va manzillashni simulyatorlar bilan o‘rganasiz.",
   tavsif="Kompyuter tarmoqlarini paket simulyatorlari bilan o‘rgatuvchi darslik."),
 "kompyuter-tashkil-etish": dict(
   uslub="Sci-fi HUD — kosmik kema muhandislik paneli", prefiks="ke", logo="⌬", prog="kte", kicker="Kompyuter arxitekturasi", tema="dark",
   chip='<span class="chip">🛰 <b>Apparat simulyatorlari</b></span>', maskot="🛸", rang="#050A14",
   fonts=gf("Orbitron:wght@600;800", "Rajdhani:wght@500;600;700", "Share+Tech+Mono"), disp='"Orbitron"', body='"Rajdhani"', mono='"Share Tech Mono"',
   dark=dict(accent="#22D3EE", a2="#FB923C", rgb="34,211,238", bg="#050A14", bg2="#0A1324", text="#E6F6FF", t2="#9FC3D6", muted="#5F8196"),
   light=dict(accent="#0E7490", a2="#C2410C", rgb="14,116,144", bg="#F2F8FB", bg2="#E3EEF3", text="#08202B", t2="#33535F", muted="#62808C"),
   grad="radial-gradient(1000px 480px at 50% -20%,rgba(34,211,238,.12),transparent 60%),repeating-linear-gradient(0deg,rgba(34,211,238,.03) 0 1px,transparent 1px 4px)",
   extra="body{font-size:17.5px}h1,h2{letter-spacing:.01em}",
   hero="Protsessor qanday «o‘ylaydi», xotira piramidasi, magistrallar va GPU — kompyuterning ichini muhandislik paneli orqali qatlam-qatlam ochasiz.",
   tavsif="Kompyuterni tashkil etishni apparat simulyatorlari bilan o‘rgatuvchi darslik."),
 "operatsion-tizimlar": dict(
   uslub="Shahar boshqaruvi — izometrik SimCity", prefiks="ot", logo="⚙", prog="ot", kicker="Operatsion tizimlar", tema="light",
   chip='<span class="chip">🏙 <b>OT simulyatorlari</b> · terminal</span>', maskot="🏙", rang="#F3F8FC",
   fonts=gf("Fredoka:wght@500;600", "Nunito+Sans:wght@400;600;700", "Ubuntu+Mono:wght@400;700"), disp='"Fredoka"', body='"Nunito Sans"', mono='"Ubuntu Mono"',
   dark=dict(accent="#FB923C", a2="#4ADE80", rgb="251,146,60", bg="#0F172A", bg2="#16213A", text="#EEF2F9", t2="#B1BCD0", muted="#7885A0"),
   light=dict(accent="#EA580C", a2="#16A34A", rgb="234,88,12", bg="#F3F8FC", bg2="#E6EFF6", text="#162033", t2="#42506A", muted="#73819A"),
   grad="radial-gradient(900px 420px at 90% -10%,rgba(56,189,248,.16),transparent 60%),radial-gradient(800px 400px at 0% 30%,rgba(134,239,172,.14),transparent 60%)",
   hero="Operatsion tizim — kompyuter shahrining meri: jarayonlar — mashinalar, protsessor — chorraha, xotira — avtoturargoh. Planlashtirish va xotira boshqaruvini o‘yin orqali o‘rganasiz.",
   tavsif="Operatsion tizimlarni simulyatorlar va terminal trenajori bilan o‘rgatuvchi darslik."),
 "oyd": dict(
   uslub="RPG fentezi — qahramonlar olami", prefiks="oy", logo="⚔", prog="oyd", kicker="OOP · Java va C#", tema="dark",
   chip='<span class="chip">🛡 <b>Klass = qahramon</b> · kvestlar</span>', maskot="🧙", rang="#140A26",
   fonts=gf("Cinzel:wght@600;700", "Lora:wght@400;600", "Fira+Code:wght@400;600"), disp='"Cinzel"', body='"Lora"', mono='"Fira Code"',
   dark=dict(accent="#FBBF24", a2="#34D399", rgb="251,191,36", bg="#140A26", bg2="#1D1035", text="#F5EEDC", t2="#CBBFA4", muted="#8E8270"),
   light=dict(accent="#7C2D12", a2="#047857", rgb="124,45,18", bg="#FBF5E6", bg2="#F2E8D0", text="#21160A", t2="#584633", muted="#8A7860"),
   grad="radial-gradient(1000px 480px at 80% -10%,rgba(167,139,250,.18),transparent 60%),radial-gradient(700px 360px at 0% 40%,rgba(251,191,36,.08),transparent 60%)",
   hero="Klass — qahramon shabloni, obyekt — qahramonning o‘zi. Inkapsulyatsiya, vorislik va polimorfizmni RPG olami kvestlari orqali o‘zlashtirasiz.",
   tavsif="Obyektga yo‘naltirilgan dasturlashni RPG-kvestlar bilan o‘rgatuvchi darslik."),
 "mashinali-oqitish": dict(
   uslub="Data-art laboratoriyasi — neon gradientlar", prefiks="ml", logo="◇", prog="ml", kicker="Mashinali o‘qitish · Python", tema="dark",
   chip='<span class="chip">🧠 <b>scikit-learn</b> · brauzerda</span>', maskot="🧠", rang="#13112E",
   fonts=gf("Sora:wght@500;700", "Inter:wght@400;600", "JetBrains+Mono:wght@400;600"), disp='"Sora"', body='"Inter"', mono='"JetBrains Mono"',
   dark=dict(accent="#E879F9", a2="#38BDF8", rgb="232,121,249", bg="#13112E", bg2="#1B1840", text="#F1EEFF", t2="#BDB6E2", muted="#8580B0"),
   light=dict(accent="#9333EA", a2="#0284C7", rgb="147,51,234", bg="#F8F6FF", bg2="#EEEAFD", text="#18123A", t2="#463F72", muted="#7A74A3"),
   grad="radial-gradient(1000px 500px at 85% -10%,rgba(236,72,153,.18),transparent 60%),radial-gradient(900px 460px at -10% 20%,rgba(56,189,248,.14),transparent 60%)",
   hero="Ma’lumot → model → bashorat. Modelni shu sahifaning o‘zida o‘qitasiz: regressiya, klassifikatsiya, klasterlash va baholash — real datasetlar bilan.",
   tavsif="Mashinali o‘qitishni brauzerdagi Python va scikit-learn bilan o‘rgatuvchi darslik."),
}

def tema_css(c):
    d, l = c["dark"], c["light"]
    def vars_(v, codebg):
        return ("--accent:%s;--accent-2:%s;--accent-rgb:%s;--bg:%s;--bg-2:%s;--text:%s;--text-2:%s;--muted:%s;--code-bg:%s;--code-line:#1B2440;"
                % (v["accent"], v["a2"], v["rgb"], v["bg"], v["bg2"], v["text"], v["t2"], v["muted"], codebg))
    return """/* «%s» mavzusi */
:root{%s--surface:rgba(255,255,255,.05);--surface-2:rgba(255,255,255,.085);--line:rgba(255,255,255,.12);--line-2:rgba(255,255,255,.22);
  --ok:#34D399;--bad:#FB7185;--warn:#FBBF24;--info:#60A5FA;
  --f-display:%s,"Segoe UI",system-ui,sans-serif;--f-body:%s,"Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif;--f-mono:%s,Consolas,Menlo,monospace}
[data-theme="light"]{%s--surface:#FFFFFF;--surface-2:rgba(0,0,0,.035);--line:rgba(20,30,60,.12);--line-2:rgba(20,30,60,.22);
  --ok:#059669;--bad:#DC2626;--warn:#B45309;--info:#2563EB}
body{background-image:%s;background-attachment:fixed}
.brand .logo{background:linear-gradient(135deg,var(--accent),var(--accent-2))!important;color:var(--bg)!important;font-weight:800}
.hero h1{font-size:clamp(1.6rem,3.4vw,2.6rem)!important;line-height:1.15}
.hero h1.uzun{font-size:clamp(1.35rem,2.6vw,2.05rem)!important}
code{color:var(--accent)}
.pyto:before{content:"%s"}
.pe-bar .btn.primary{color:#fff}
[data-theme="dark"] .pe-bar .btn.primary{color:var(--bg)}
%s
""" % (c["uslub"], vars_(d, "#0B1020"), c["disp"], c["body"], c["mono"], vars_(l, "#0F172A"), c["grad"], c["maskot"], c.get("extra", ""))

def sozlama_py(slug, c, kurs):
    lab = getattr(kurs, "AMALIY_TUR", "amaliy") == "laboratoriya"
    nm, na = len(kurs.MARUZA), len(kurs.AMALIY)
    lines = [
        "# -*- coding: utf-8 -*-",
        "# «%s» darsligi sozlamalari (temalar.py yaratgan; qo‘lda tahrirlash mumkin)" % kurs.FAN["nom"],
        "PREFIKS = %r" % c["prefiks"], "PROG = %r" % c["prog"], "LOGO = %r" % c["logo"], "KICKER = %r" % c["kicker"],
        "CHIP = %r" % c["chip"], "RANG = %r" % c["rang"], "TEMA_STANDART = %r" % c["tema"], "FONTS = %r" % c["fonts"],
        "HERO_MATN = %r" % c["hero"], "TAVSIF = %r" % c["tavsif"],
        "XUSUSIYATLAR = [",
        "    ('🎮', 'Interaktiv tajriba', 'Har bir darsda simulyator va vidjetlar: sinab ko‘rib, o‘zgartirib o‘rganasiz.'),",
        "    ('🧪', 'Darhol tekshiruv', 'Testlar va topshiriqlar natijasi shu zahoti ko‘rinadi, xatolar tushuntiriladi.'),",
        "    ('⚡', 'Qisqa va aniq', 'Mavzu kichik bloklarga bo‘lingan: hayotiy misol, tushuntirish, mashq.'),",
        "    ('📋', 'Fan dasturiga mos', 'Dars nomlari va rejalari tasdiqlangan fan dasturidan so‘zma-so‘z.'),",
        "    ('📤', 'Vazifa topshirish', 'Natijani rasmga olib, Discord’dagi dars postiga yuborasiz.'),",
        "]",
        "MODULLAR = [",
        "    ('Ma’ruza darslari', [('m', i) for i in range(1, %d)])," % (nm + 1),
        "    (%r, [('a', i) for i in range(1, %d)])," % ("Laboratoriya ishlari" if lab else "Amaliy mashg‘ulotlar", na + 1),
        "]",
        "USLUB = %r" % c["uslub"],
        "MASKOT = %r" % c["maskot"],
    ]
    return "\n".join(lines) + "\n"

def main():
    sys.stdout.reconfigure(encoding="utf-8")
    majburan = "--majburan" in sys.argv
    slugs = [a for a in sys.argv[1:] if not a.startswith("--")] or list(T)
    import importlib.util
    for slug in slugs:
        d = os.path.join(KURSLAR, slug)
        kp = os.path.join(d, "kurs.py")
        if not os.path.exists(kp): print("—", slug, "(kurs.py hali yo‘q)"); continue
        spec = importlib.util.spec_from_file_location("k", kp); kurs = importlib.util.module_from_spec(spec); spec.loader.exec_module(kurs)
        c = T[slug]
        os.makedirs(os.path.join(d, "darslar"), exist_ok=True)
        for fn, mazmun in (("tema.css", tema_css(c)), ("sozlama.py", sozlama_py(slug, c, kurs))):
            p = os.path.join(d, fn)
            if os.path.exists(p) and not majburan: print("  bor:", slug, fn); continue
            open(p, "w", encoding="utf-8").write(mazmun); print("✓", slug, fn)
        print("   ", kurs.FAN["nom"], "|", len(kurs.MARUZA), "M +", len(kurs.AMALIY), getattr(kurs, "AMALIY_TUR", "amaliy"))

if __name__ == "__main__":
    main()
