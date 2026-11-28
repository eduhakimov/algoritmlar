# Dvigatel kurslarini tarjima qilish (uz → en, ru, zh)

Bu qo‘llanma `_kurslar/` dagi barcha kurslar (dvigatel bilan quriladiganlar) uchun.
Natija: `D:\Bahtiyor\Saytlar\<slug>\en\`, `\ru\`, `\zh\` — o‘zbekcha sayt bilan bir xil yo‘llar,
har sahifada til tanlagich (UZ · EN · RU · 中文), `hreflang`, sitemap, tildagi bosh sahifa havolasi (`?lang=en`).

## Qanday ishlaydi (qisqacha)
1. `qurish.py` avval **o‘zbekcha** saytni quradi.
2. `tarjima/til.py ajrat` qurilgan o‘zbekcha sahifalardan tarjima qilinadigan matnni ajratadi
   (HTML matn, `title`/`data-title`/`data-desc`/`data-toc`... atributlari, vidjet JS satrlari, quiz JSON).
   **Tarjima qilinmaydi:** dastur kodi (`<script type="text/plain">`: `kod`, `yechim`, `baza`, w-web kodlari) va test JSON (`testlar`) — aks holda testlar buziladi.
   Dvigatelning umumiy matnlari (tugmalar, sarlavhalar, natija paneli, py.js) bir marta tarjima qilingan: `_dvigatel/tarjima/umumiy_<til>.json` — ular ajratilmaydi.
3. Tarjimon `ish/<kod>.<til>.json` yozadi, `tekshir` bilan tekshiradi.
4. `qabul` tarjimani `lug/<kod>.<til>.json` ga **matn bo‘yicha** saqlaydi (`{"o‘zbekcha": "tarjima"}`).
   Shuning uchun dars keyin o‘zgarsa ham tarjima yo‘qolmaydi — faqat yangi/o‘zgargan matn qayta ajratiladi.
5. `qurish.py <slug>` endi o‘zbekcha sayt bilan birga `lug/` dagi har til uchun `<site>/<til>/` ni ham quradi.
   Tarjimasi yo‘q matn o‘zbekcha qoladi va qurishda `tarjimasiz matn N` deb ko‘rsatiladi.

## Fayllar (har kurs uchun)
```
_kurslar/<slug>/tarjima/
  ish/<kod>.uz.json     — ajrat yaratadi: {"0": "matn ⟦1⟧qalin⟦2⟧ ...", ...}
  ish/<kod>.en.json     — SIZ yozasiz (xuddi shu id'lar)   (.ru.json, .zh.json ham)
  lug/<kod>.<til>.json  — qabul yaratadi (qo‘lda tahrirlamang)
```
`<kod>`: `m01…m15` (ma’ruza), `a01…a21` (amaliy/laboratoriya), `l01…` (alohida laboratoriya), `index` (kurs bosh sahifasi).

## Ish tartibi (bitta kurs)
Barcha buyruqlar `D:\Bahtiyor\Saytlar\_kurslar\_dvigatel` papkasidan:
```
python -I qurish.py <slug>                                  # 1. o‘zbekcha sayt (yangi bo‘lsin)
python -I -X utf8 tarjima/til.py ajrat <slug>               # 2. ish/*.uz.json
#    3. har <kod> uchun ish/<kod>.en.json, .ru.json, .zh.json yozing
python -I -X utf8 tarjima/til.py tekshir <slug> <kod> <til> # 4. "OK" chiqmaguncha tuzating
python -I -X utf8 tarjima/til.py qabul <slug>               # 5. lug/ ga qo‘shish
python -I qurish.py <slug>                                  # 6. uz + en/ru/zh saytlar
python -I -X utf8 tarjima/til.py holat <slug>               # 7. necha foiz tarjima qilingan
python -X utf8 sinov_brauzer.py <slug>/en                   # 8. brauzer sinovi (server :8770 ishlashi kerak)
```
Bitta tilni yoki bir nechta darsni bo‘lib ishlash mumkin: `qabul` faqat mavjud va tekshiruvdan o‘tgan fayllarni qo‘shadi;
`qurish` mavjud tarjimalardan foydalanadi. Bir til faqat **qisman** bo‘lsa ham o‘sha til sahifalari quriladi
(tarjimasiz qismlar o‘zbekcha) — shuning uchun joylashdan oldin `holat` 100% ga yaqin bo‘lsin.

## Tarjima qoidalari
1. `⟦1⟧`, `⟦2⟧`… — niqoblangan HTML teg/kod. Har birini **aynan bir martadan** saqlang, raqamini o‘zgartirmang. Tartib gapga qarab o‘zgarishi mumkin, lekin o‘rab turgan juftlar mantiqan to‘g‘ri qolsin.
2. Har bir id tarjima qilinsin, ortiqcha id qo‘shilmasin.
3. **Kodga o‘xshash** qiymatlar (o‘zgaruvchi/funksiya nomi, CSS selektor, fayl nomi, formula, buyruq `ping 8.8.8.8`, `Ctrl + C`, URL, raqam, sinf nomi) — **o‘zgarishsiz** qaytaring. Ajratgich ba’zan vidjet ichidagi solishtiriladigan qiymatlarni ham oladi: agar matn tugma/variant qiymati bo‘lsa va JS uni solishtirsa (masalan `'Ha'`), shubha bo‘lsa — o‘zgartirmang va sahifani brauzerda sinang.
4. JS satrlaridan olingan matnda `\'` yoki `\n` bo‘lsa — o‘zingiz yangi qochirish qo‘shmang; oddiy matn yozing (qochirishni dvigatel o‘zi qiladi). Tirnoqlar uchun ’ “ ” « » dan foydalaning.
5. Dastur/ilova nomlari va ularning menyu-tugma nomlari (Settings, Device Manager, Task Manager, `show ip route`, IntelliJ “New Project”) — asl inglizcha. Rus/xitoy tilida asl nom qoladi, kerak bo‘lsa qavsda izoh.
6. Atamalar: ma’ruza = Lecture / Лекция / 讲座; amaliy mashg‘ulot = Practical class / Практическое занятие / 实践课; laboratoriya ishi = Lab work / Лабораторная работа / 实验课; Mustaqil ish = Independent work / Самостоятельная работа / 自主学习; Nazorat savollari = Review questions / Контрольные вопросы / 复习题; Xulosa = Summary / Итоги / 小结; Yakuniy test = Final test / Итоговый тест / 结业测试; Mustahkamlash = Practice / Закрепление / 巩固练习; Boss = Boss.
7. Muallif: «Hakimov Bahtiyorjon Muzaffar o‘g‘li» — barcha tillarda lotin harfida. Andijon davlat universiteti = Andijan State University / Андижанский государственный университет / 安集延国立大学.
8. O‘zbek hayotiy misollari (Toshkent, Payme, Uzum, ADU, so‘m) — joy/brend nomlari qoladi, mazmun tarjima qilinadi; «so‘m» = soum / сум / 苏姆.
9. Uslub: talabaga «siz» (you / «вы» / 你), qisqa va jonli. Rus — «ёлочки», xitoy — xitoycha tinish belgilari.
10. Fayl katta bo‘lsa: tarjimani o‘z scratchpad papkangizdagi kichik Python skript bilan yozing (loyihaga boshqa fayl yozmang), so‘ng `tekshir`.

## Muhim cheklovlar
- **Dars manbalariga (`darslar/*.html`) va dvigatelga tegmang.** Faqat `tarjima/ish/` ga yozasiz.
- Python/SQL/JS kodidagi o‘zbekcha izoh va `print()` matnlari tarjima qilinmaydi (testlar to‘g‘ri qolishi uchun) — bu ataylab.
- Dvigatelda xato topsangiz (tugma tarjimasi yo‘q, sahifa buziladi) — dvigatel egasi sessiyasiga yozing.
- Joylash: kurs tayyor bo‘lgach (`holat` ≈100%, brauzer sinovi toza) dvigatel egasiga yozing — u `joyla.sh` bilan yangi versiya qilib joylaydi.

## Istisno: «Dasturlash asoslari» (`dasturlash`)
Bu kurs dvigatel bilan emas, `D:\Bahtiyor\Saytlar\dasturlash-qurish\qurish.py` bilan quriladi, lekin tarjima quvuri bir xil:
tarjima fayllari `_kurslar/dasturlash/tarjima/ish|lug/` da. Ish tartibi:
```
cd D:\Bahtiyor\Saytlar\dasturlash-qurish && python -I qurish.py        # uz sayt (+ lug bo'lsa en/ru/zh avtomatik)
cd D:\Bahtiyor\Saytlar\_kurslar\_dvigatel
python -I -X utf8 tarjima/til.py ajrat dasturlash
...  tarjima, tekshir, qabul  — yuqoridagidek ...
cd D:\Bahtiyor\Saytlar\dasturlash-qurish && python -I qurish.py        # en/ru/zh shu yerda quriladi (til.qur)
```
Dars manbalari: `dasturlash-qurish/darslar/*.html`.

## Hajm haqida
Bitta 36 darslik kurs ≈ 0,8–1 mln belgi (har til uchun). Ishni darslar bo‘yicha bo‘ling (masalan, bir agent — bir nechta `<kod>`), har biri o‘z fayllarini yozsin; `qabul` hammasini birlashtiradi.
Sinov: soxta tarjima bilan (har satr o‘zgartirilgan) 36 sahifaning hammasi brauzerda xatosiz ishladi — kod satrlari ajratilmaydi.
