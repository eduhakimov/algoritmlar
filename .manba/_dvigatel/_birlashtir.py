# -*- coding: utf-8 -*-
# Bir martalik yordamchi: qo'shimcha vidjetlarni py.js ga qo'shadi va umumiy vidjet.css ni yaratadi.
import os
D = os.path.dirname(os.path.abspath(__file__))
p = os.path.join(D, "py.js"); s = open(p, encoding="utf-8").read()
add = open(os.path.join(D, "qoshimcha_vidjetlar.js"), encoding="utf-8").read()
anchor = '  ' + chr(36) * 2 + '(".w-py").forEach(pyVidjet);'
if "function sqlVidjet" not in s:
    assert s.count(anchor) == 1, "anchor"
    s = s.replace(anchor, add + "\n" + anchor)
    open(p, "w", encoding="utf-8").write(s)
t = open(r"D:/Bahtiyor/Saytlar/dasturlash-qurish/tema.css", encoding="utf-8").read()
v = t[t.index("/* --- statik kod bloklari"):]
v = v.replace("57,255,136", "var(--accent-rgb)").replace("#39FF88", "var(--accent)").replace("#22C55E", "var(--accent)").replace("color:#06210F", "color:var(--bg)")
extra = """
/* --- SQL va veb vidjetlari --- */
.sql-out{margin-top:4px}.sql-nat{margin:0}.sql-nat table{font:13.5px var(--f-mono)}.sql-nat td,.sql-nat th{padding:6px 10px}
.sql-n{display:block;color:var(--muted);font-size:.8rem;margin-top:4px}.nul{color:var(--muted)}
.sql-jad{margin-top:10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:.9rem}
.web-tab{display:flex;gap:6px;margin-bottom:8px}
.web-natija{display:block;width:100%;border:1px solid var(--line-2);border-radius:12px;background:#fff}
.web-t{padding:6px 12px;border-radius:10px;margin:4px 0;font-size:.92rem}.web-t.ok{color:var(--ok);background:rgba(var(--accent-rgb),.06)}.web-t.no{color:var(--bad);background:rgba(255,92,122,.06)}
"""
open(os.path.join(D, "vidjet.css"), "w", encoding="utf-8").write(":root{--code-bg:#0B1020;--code-line:#1B2440}\n" + v + extra)
print("py.js:", "function sqlVidjet" in open(p, encoding="utf-8").read(), "vidjet.css:", len(v))
