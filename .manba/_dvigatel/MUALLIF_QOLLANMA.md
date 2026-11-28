# Kafedra interaktiv darsliklari — muallif qo‘llanmasi (barcha fanlar uchun)

Andijon davlat universiteti, «Kompyuter injiniringi» kafedrasi. O‘quvchilar — OTMga yangi kirgan, Z avlodi talabalari (kunduzgi va sirtqi).
Har bir dars — bitta HTML sahifa. Siz faqat **dars mazmunini** yozasiz: `D:\Bahtiyor\Saytlar\_kurslar\<slug>\darslar\m01.html … aNN.html`.
Sarlavha, reja, mundarija, natija paneli, pager va dizayn `_dvigatel\qurish.py` tomonidan avtomatik qo‘shiladi.

## 0. Avval o‘qing
1. Shu qo‘llanma.
2. **Etalon dars:** `D:\Bahtiyor\Saytlar\dasturlash-qurish\darslar\m04.html` (manba) va uning qurilgan ko‘rinishi
   `D:\Bahtiyor\Saytlar\dasturlash\1_Maruza_darslari\04_….html`. Amaliyot etaloni: `D:\Bahtiyor\Saytlar\dasturlash-qurish\darslar\a07.html`, `a14.html`.
   Sifat, ohang, zichlik, tuzilishni aynan shunday (yoki yaxshiroq) qiling. Etalon Python kursi — boshqa fanda o‘sha fanning tabiatiga mos interaktivlikni tanlang.
3. **Fan ma’lumotlari:** `_kurslar\<slug>\kurs.py` — fan dasturidan so‘zma-so‘z ko‘chirilgan (FAN, MARUZA, AMALIY, MUSTAQIL, TN, ADABIYOT, IZOH).
   `_kurslar\<slug>\sozlama.py` — fanning vizual uslubi (`USLUB`), maskot (`MASKOT`).
4. Har bir darsingizning rasmiy nomi va reja bandlari: `cd /d/Bahtiyor/Saytlar/_kurslar/_dvigatel && python -I reja.py <slug> m03 a05`

## 1. Qat’iy qoidalar
1. **Mavzular o‘zgartirilmaydi.** Dars nomi va reja avtomatik qo‘yiladi. Har bir reja bandi uchun alohida
   `<section class="sec" data-sub="N.k-mavzu">` yozing va `<h2>` ga **reja.py chiqargan bandni aynan** qo‘ying (`data-toc` — 2–4 so‘zli qisqa nom).
   Fan dasturida yo‘q mavzuni asosiy bo‘lim qilmang (kichik «Bilasizmi?», misol yoki keyingi darsga ko‘prik sifatida qo‘shimcha ma’lumot mumkin).
   Ikki dars nomi bir xil bo‘lsa (fan dasturida shunday yozilgan) — ikkinchisini o‘sha mavzuning **chuqurroq davomi** qiling (yangi misollar, murakkabroq topshiriqlar), takrorlamang.
2. **Mustaqil ish** bo‘limida `kurs.py` dagi `MUSTAQIL` ro‘yxatidan shu darsga mos bandni **aynan** keltiring (qo‘shtirnoqda, soati bilan).
3. **Til:** sodda, jonli, xatosiz o‘zbek (lotin). Apostroflar: `o‘ g‘ O‘ G‘` (U+2018), tutuq `’` (U+2019). Atama birinchi uchraganda inglizcha/ruscha muqobili qavsda.
   «Do‘stona ustoz» ohangi, «siz» murojaati. Ilmiy quruqlik va «suv» yo‘q.
4. **Z avlodi:** har mavzu hayotiy misoldan boshlanadi (Telegram, Instagram, Payme/Click, Uzum, my.gov.uz, o‘yinlar, futbol, metro, stipendiya).
   Qisqa bloklar, ko‘p vizual (jadval, SVG sxema), har 2–3 abzasda interaktiv element. `hook`, `pyto` (maskot), `minut`, `hayot`, `boss`, `xp` bloklari.
5. **Faktik aniqlik:** barcha da’volar to‘g‘ri bo‘lsin; raqam/sana/statistikani bilmasangiz — umumiy so‘z bilan yozing, uydirmang.
6. Har bir darsda kamida **bitta o‘ziga xos JS vidjet/simulyator** (inline `<style>`/`<script>`, id’lar dars kodi bilan boshlanadi: `m05-…`), plus standart mashqlar.
7. Faqat o‘zingizga berilgan fayllarni yarating/o‘zgartiring. `_dvigatel\*`, `kurs.py`, `sozlama.py`, `tema.css`, boshqa darslarga tegmang.

## 2. Fayl tuzilishi
```html
<!--meta
{ "lead": "1–3 gaplik jozibali kirish", "goals": ["… ola olasiz", "(4–7 ta)"], "z": "2–4 so‘zli shior", "pyto": "maskot maslahati (ixtiyoriy)" }
-->
<div class="hook"><b class="q">Qiziqtiruvchi savol?</b><p>…</p></div>
<section class="sec" data-toc="Tayanch iboralar" data-sub="Lugʻat"> w-flip (8–10 atama) </section>
<section class="sec" data-toc="…" data-sub="N.1-mavzu"><h2>REJA BANDI AYNAN</h2> … </section>   (har reja bandi uchun)
<section class="sec" data-toc="Ko‘p uchraydigan xatolar" data-sub="Ogohlantirish"> … </section>
<section class="sec" data-toc="Mustahkamlash" data-sub="Mashqlar"> .minut + .hayot + w-tf/w-match </section>
<section class="sec" data-toc="Yakuniy test" data-sub="Nazorat"> w-quiz (10 savol) </section>          ← ma’ruzada
<section class="sec" data-toc="Nazorat savollari" data-sub="Savol-javob"> 8–10 details.qa </section>
<section class="sec" data-toc="Mustaqil ish" data-sub="Topshiriq"> MUSTAQIL bandi + w-variant (12 variant) + baholash jadvali </section>
<section class="sec" data-toc="Xulosa" data-sub="Yakun"> .takeaways (6–8) </section>
```
**Amaliy / laboratoriya:** hook → «Tayanch iboralar» (6–8) → «Nazariy eslatma» (qisqa) → har reja bandi bo‘yicha: **namunaviy topshiriq**
(qadam-baqadam: `ol.steps`), **sinov ishlari** (`w-trials` — bashorat), **mustaqil topshiriqlar** (kamida 6 ta, oson → qiyin, avtomatik tekshiriladigan
iloji boricha) → «Ko‘p uchraydigan xatolar» → `.boss` («Boss level») → «Mustahkamlash» (5 savol) → «Nazorat savollari» → «Mustaqil ish» → «Xulosa».
Laboratoriya ishida qo‘shimcha: ish maqsadi, jihozlar/dasturlar, bajarish tartibi, hisobot shakli (`ul.checklist data-pts`).

## 3. Vidjetlar
### Standart (JSON qat’iy to‘g‘ri bo‘lsin; ichki qo‘shtirnoq `\"`)
* `w-flip` `[{"t":"Atama","d":"Ta’rif"}]` · `w-tf` `[{"s":"Fikr","a":true,"e":"Izoh"}]` · `w-quiz` `[{"q":"…","o":["to‘g‘ri","…"],"a":0,"e":"…"}]` (aralashtiriladi)
* `w-match` `[["chap","o‘ng"]]` · `w-order` `["1-qadam","2-qadam"]` (to‘g‘ri tartibda) · `w-variant` (12 ta satr)
* `w-trials` `[{"t":"Nom","task":"<p>…</p>","predict":{"q":"…","o":["…"],"a":1},"result":"…","why":"…","more":"…"}]`
* `ol.steps > li > .st-title`, `ul.checklist > li[data-pts]`, `div.tabs > div.tab[data-label]`, `div.qa-list > details.qa`
* Bloklar: `callout def|tip|info|note|warn|bad`, `grid c2|c3`, `card`, `feature`, `table-wrap` + `.cap`, `figure.fig` (SVG, id’lar noyob), `takeaways`, `num-list`
* Z-bloklar: `hook`, `pyto` (fan maskoti avtomatik), `minut` (`<h4>// 1 DAQIQADA ESLAB QOLING</h4>`), `hayot`, `boss`, `xp`, `pre.code`, `term` (terminal)
### Kod vidjetlari (brauzerda ishlaydi)
* **`w-py`** — Python (Pyodide): `script.kod`, ixtiyoriy `script.testlar` (`[{"in":"…","out":"…"}]` yoki `"bor":[…]`), `script.yechim`, `data-stdin`, `data-trace`, `data-bug`.
  `input("taklif")` dagi taklif chiqishga yoziladi; testli topshiriqlarda `input()` ni taklifsiz ishlating. numpy, sklearn, scipy, sqlite3, turtle, tkinter (soddalashgan) ishlaydi.
* `data-tez` — katta hajmli tezlik namoyishlari (100 000+ amal) uchun: kod kuzatuvsiz, to‘liq tezlikda ishlaydi (cheksiz sikl ushlanmaydi — faqat ishonchli kodda).
* **`w-trace`** — Python qadamma-qadam vizualizator (`script.kod`, `data-stdin`; < 400 qadam).
* **`w-sql`** — SQLite (brauzerda): `script.baza` (CREATE/INSERT — har vidjetda yangi baza), `script.kod` (talabaga boshlang‘ich so‘rov),
  `script.yechim` (to‘g‘ri so‘rov; bo‘lsa — avtomatik tekshiruv natija jadvallarini solishtiradi; tartib faqat ORDER BY bo‘lsa yoki `data-tartib` bo‘lsa muhim),
  `data-tekshir="SELECT … ORDER BY …"` — INSERT/UPDATE/DELETE/CREATE topshiriqlari uchun yakuniy holatni tekshiruvchi so‘rov.
* **`w-web`** — HTML/CSS/JS jonli muharrir: `script.html`, `script.css`, `script.js` (ixtiyoriy), `data-height`,
  `script.talablar` `[{"sel":"nav a","min":3,"nom":"Menyuda kamida 3 ta havola"},{"js":"return document.title.length>0","nom":"…"}]`, `script.yechim` (to‘liq HTML; `<style>` bo‘lsa CSS’ga ajratiladi).
  JS yechim: alohida `script.yechim-js` (shuningdek `yechim-html`, `yechim-css`) — 💡 tugmasi har birini o‘z yorlig‘iga qo‘yadi. Eski usul (`<!-- JS yorlig‘iga: … -->` izohi `yechim` ichida) ham avtomatik JS yorlig‘iga ko‘chiriladi.
  Tekshiruv iframe yuklangandan 300 ms keyin ishlaydi; `document.body.textContent` dvigatel skriptini ham o‘z ichiga oladi — xato matnini `pre` dan qidiring.
* Kod ichida `</script>` bo‘lmasin; kodni HTML-qochirmang (text/plain).

### Fanga mos interaktivlik (tavsiya)
* Raqamli texnologiyalar / AKT: ofis dasturlari simulyatorlari (lenta-menyu, formula maydoni, jadval katakchalari — sof JS), fishing/xavfsizlik o‘yinlari, qidiruv kvestlari, elektron jadval hisob-kitoblari (JS jadval yoki w-py), SI prompt-trenajor.
* Algoritmlar: w-py + w-trace, saralash/qidiruv/graf animatsiyalari (canvas/SVG).
* Ma’lumotlar bazasi: w-sql (asosiy!), ER-diagramma SVG, normalizatsiya pazllari.
* Veb: w-web (asosiy!), DOM/HTTP animatsiyalari.
* Tarmoqlar: paket/OSI/TCP animatsiyalari, subnet kalkulyatori, topologiya quruvchi (JS).
* Kompyuterni tashkil etish: CPU sikli, kesh, xotira iyerarxiyasi, konveyer simulyatorlari (JS), ikkilik/o‘n oltilik konvertorlar (w-py yoki JS).
* Operatsion tizimlar: CPU planlashtirish (Gantt), sahifa almashtirish, deadlock, terminal trenajori (JS), w-py simulyatsiyalar.
* OYD: fan dasturi Java/C# asosida — Java/C# kodini `pre.code` bilan ko‘rsating; tushunchalarni brauzerda **Python’dagi ekvivalent** (w-py) va JS vizualizatorlar bilan sinatib bering («Java’da shunday, uni hozir Python’da sinab ko‘ramiz»); Java kodini kompyuterda ishga tushirish yo‘riqnomasi.
* Mashinali o‘qitish: w-py + sklearn/numpy (birinchi yuklash sekin — demo ma’lumotlari kichik bo‘lsin), JS vizualizatorlar (gradient tushish, K-Means).

## 4. Tekshirish (majburiy)
```
cd /d/Bahtiyor/Saytlar/_kurslar/_dvigatel
python -I tekshir.py ../<slug>/darslar/a05.html     # → JAMI XATOLAR: 0
python -I qurish.py <slug> a05                        # → ⚠ ogohlantirishsiz (faqat o‘z darslaringiz kodlari bilan!)
```
`qurish.py` ni argumentsiz (butun fan) ishga tushirmang — buni bosh muallif qiladi.
Qurilgan sahifani ko‘rish: `http://localhost:8770/<slug>/1_Maruza_darslari/…` (server ishlayotgan bo‘lsa). Ichki JS vidjetlaringizni brauzerda sinab ko‘ring.

## Uchinchi dars turi: LABORATORIYA (ixtiyoriy)
Agar fan dasturida ma’ruza, amaliy va laboratoriya alohida ro‘yxat bo‘lsa, kurs.py ga `LABORATORIYA = [(2, "…"), …]` (AMALIY bilan bir xil format) qo‘shing. Darslar: `darslar/l01.html…`, sayt papkasi `3_Laboratoriya_ishlari`, nomi «N-laboratoriya ishi», Discord posti «N-laboratoriya ishi». `qurish.py <slug> l03`, `reja.py <slug> l03` ishlaydi. LABORATORIYA bo‘lmagan kurslar o‘zgarmaydi.
