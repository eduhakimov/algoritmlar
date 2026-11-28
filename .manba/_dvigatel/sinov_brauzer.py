# -*- coding: utf-8 -*-
"""Kursning barcha dars sahifalarini headless Chrome'da ochib, har bir vidjetni yechim bilan sinaydi (__sina).
Foydalanish: python -X utf8 sinov_brauzer.py <slug> [--port 8770]
Natija: har bir sahifa uchun bir qator; oxirida XATOLI sahifalar soni. Server (localhost:8770) ishlab turgan bo'lishi kerak."""
import sys, os, json, glob, asyncio, time
from playwright.async_api import async_playwright

SAYT = r"D:/Bahtiyor/Saytlar"
SINA_JS = None  # brauzer localStorage'dagi '__sina' bilan bir xil kod (pastda yuklanadi)

async def main():
    slug = sys.argv[1]; port = 8770
    if "--port" in sys.argv: port = int(sys.argv[sys.argv.index("--port") + 1])
    fayllar = sorted(glob.glob(os.path.join(SAYT, slug, "[123]_*", "*.html")))
    if "--n" in sys.argv:  # tezkor sinov: har bo'limdan bitta sahifa, jami N tagacha
        n = int(sys.argv[sys.argv.index("--n") + 1]); bol = {}
        for f in fayllar: bol.setdefault(os.path.basename(os.path.dirname(f)), f)
        fayllar = list(bol.values())[:n]
    async with async_playwright() as p:
        br = await p.chromium.launch(channel="chrome", headless=True)
        ctx = await br.new_context()
        sahifa = await ctx.new_page()
        # __sina kodini mahalliy brauzerdan olish o'rniga — faylda saqlangan nusxa
        sina = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "sina.js"), encoding="utf-8").read()
        xatoli = 0
        jsx = []
        sahifa.on("pageerror", lambda e: jsx.append(str(e)[:120]))
        for f in fayllar:
            rel = os.path.relpath(f, os.path.join(SAYT, slug)).replace("\\", "/")
            url = "http://localhost:%d/%s/%s?t=%d" % (port, slug, rel, int(time.time()))
            jsx.clear()
            t0 = time.time()
            try:
                await sahifa.goto(url, wait_until="load", timeout=60000)
                await sahifa.wait_for_timeout(1200)
                await sahifa.evaluate(sina)
                r = await sahifa.evaluate("window.__sina()")
                r = json.loads(r)
                natija = r.get("natija", [])
                qoldiq = await sahifa.evaluate("(function(){var re=/[\\u{1F300}-\\u{1FAFF}]|:ik-[a-z-]+:/u,w=document.createTreeWalker(document.body,4),n,q=0;while(n=w.nextNode()){if(re.test(n.data)&&!n.parentNode.closest('textarea,script,style,.pe-hl'))q++}return q})()")
                ok = not natija and not jsx and not qoldiq
                if not ok: xatoli += 1
                print("%s %s w%d %.0fs %s%s%s" % ("OK " if ok else "XATO", rel[:60], r.get("w", 0), time.time() - t0,
                      " | ".join(natija)[:400], (" JS:" + "; ".join(jsx)) if jsx else "", (" QOLDIQ:%d" % qoldiq) if qoldiq else ""), flush=True)
            except Exception as e:
                xatoli += 1
                print("XATO %s %s" % (rel[:60], str(e)[:200]), flush=True)
        print("JAMI: %d sahifa, %d xatoli" % (len(fayllar), xatoli), flush=True)
        await br.close()

asyncio.run(main())
