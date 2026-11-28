# Fan dasturini so‘zma-so‘z ko‘chirish (kurs.py)

Maqsad: kafedraning tasdiqlangan fan dasturidan (skan PDF) interaktiv darslik uchun **kurs.py** faylini tayyorlash.
Foydalanuvchi talabi: *mavzular, rejalar va ketma-ketlik fan dasturidan aniq olinadi va o‘zgartirilmaydi.*

## Ish tartibi
1. PDF sahifalarini PNG’ga aylantiring (`python -I`, pymupdf: `d=pymupdf.open(p); d[i].get_pixmap(dpi=110).save(...)`) — **o‘z scratchpad papkangizga**. Skanlar qiyshaygan bo‘lsa, burib/kattalashtirib o‘qing.
2. Har bir sahifani Read bilan ko‘zdan kechiring. Matnni **aynan** ko‘chiring: so‘zlar, tinish belgilari, qavslar, katta-kichik harf.
   Faqat apostroflarni bir xillashtiring: `o‘ g‘ O‘ G‘` — U+2018 (‘), tutuq belgisi — U+2019 (’): ma’ruza, ta’lim.
   Aniq o‘qib bo‘lmagan so‘zni `[o‘qilmadi]` deb belgilang — hech qachon taxmin qilib to‘ldirmang.
3. Bir nechta variant (fayl) bo‘lsa: hammasining muqovasi va mavzular jadvalini ko‘ring, **eng to‘liq** (eng ko‘p soatli, kunduzgi) variantni asos qiling;
   boshqalarini `MOSLIK` ro‘yxatida qisqa qayd eting (fayl, yo‘nalish, shakl, M/A soni, asosiysidan farqi). 1–3 KB hajmli fayllar bo‘sh — e’tiborsiz qoldiring.
4. Natijani `python -I -c "import ast;ast.parse(open(r'…\kurs.py',encoding='utf-8').read())"` bilan tekshiring.

## kurs.py formati (aynan shu nomlar)
```python
# -*- coding: utf-8 -*-
FAN = {
    "nom": "…",                 # fan nomi aynan
    "kod": "…",                 # Fan/modul kodi
    "yonalish": "6xxxxxxx – …", # asos qilingan yo‘nalish (muqovadan)
    "shakl": "kunduzgi",        # ta’lim shakli
    "kurs": "2-kurs", "semestr": "3-semestr", "kredit": 6,
    "soat": "180 soat: 30 soat ma’ruza, 42 soat amaliy, 108 soat mustaqil ta’lim",
    "manba": r"…\Fan dasturlari\2-kurs kunduzgi\….pdf",
    "tuzuvchi": "…",
    "maqsad": "…",              # «Fanning maqsadi» matni aynan
}
AMALIY_TUR = "amaliy"           # "amaliy" yoki "laboratoriya" (fan dasturidagi nomiga ko‘ra; «tajriba» bo‘lsa "laboratoriya")
MARUZA = [
    (2, "Ma’ruza nomi aynan (qalin qism)", ["kichik mavzu 1 aynan", "kichik mavzu 2 aynan", …]),
    …
]
AMALIY = [
    (2, "Amaliy/laboratoriya nomi aynan"),
    …
]
MUSTAQIL = [(4, "Mustaqil ta’lim topshirig‘i aynan"), …]
TN = ["TN1 matni", …]                       # ta’lim natijalari
ADABIYOT = ["1. …", "2. …", …]              # asosiy va qo‘shimcha adabiyotlar, axborot manbalari
MOSLIK = [("fayl yo‘li", "yo‘nalish/shakl, M/A soni, farqi"), …]
IZOH = "o‘qilmagan joylar, skandagi nomuvofiqliklar (masalan, soatlar yig‘indisi mos emas, fan nomi xato ko‘chirilgan)"
```
Ma’ruzaning kichik mavzulari fan dasturida odatda qalin sarlavhadan keyin *kursiv* gaplar bo‘lib keladi — ularni gaplar bo‘yicha alohida bandlarga ajrating.
Amaliy/laboratoriya nomi bir nechta gapdan iborat bo‘lsa, hammasini bitta satrda aynan qoldiring.
