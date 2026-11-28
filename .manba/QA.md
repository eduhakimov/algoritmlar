# QA jurnali — Algoritmlar nazariyasi

## Umumiy tekshiruv (2026-11-28)
- Statik tekshiruv (`tekshir.py`, barcha darslar): 0 xato.
- Brauzer (headless Chrome, har bir sahifa): JS xatolar 0; barcha w-py/w-trace/w-sql/w-web vidjet testlari yechim bilan o‘tdi; har sahifadagi tugmalar bosib ko‘rildi — xato yo‘q; 404 resurs yo‘q; buzilgan rasm yo‘q; © va profil havolasi bor.
- Emoji: manbada emoji bor, lekin dvigatel ularni qurishda SVG ikonga aylantiradi — qurilgan sahifada emoji qoldig‘i 0 (faqat dvigatel bezagi ✎ ☰ — dvigatel egasiga xabar berildi).
- Mobil (375px): toshish topildi (sarlavha, pager — dvigatelda tuzatildi; vidjet panjaralari, jadvallar, uzun fayl nomlari) → `tema.css` oxiriga «QA: mobil toshishdan himoya» bloki qo‘shildi. Natija: 0 sahifa toshadi.
- Mazmun: alohida agent barcha darslarni reja.py/kurs.py bilan solishtirdi, test kalitlari, faktlar, imlo tekshirildi; topilmalar qo‘lda tasdiqlanib tuzatildi (pastda).

## Tuzatildi
- m03: «n dan bog‘liq bo‘lmagan» → «n ga bog‘liq bo‘lmagan».
- a08 (8.1-jadval): «Bo‘sh to‘plam» natijasi `{}` deb ko‘rsatilgan edi → `set()`; `{}` bo‘sh lug‘at ekani izohda.
- m14: namuna matndagi «O‘zbek tili bayrami» 15-martga qo‘yilgan (aslida 21-oktabr) → «Ilm-fan haftaligi» (regex testlari o‘zgarmadi).
## Ataylab qoldirildi
- m10 reja bandi «4lectron lug‘atlar» — fan dasturi skanidagi matbaa xatosi; kurs.py da so‘zma-so‘z saqlash qoidasi bor. O‘qituvchi qarori kerak.
- m05, m09 reja bandlari oxiridagi vergul — fan dasturidagidek.
