# -*- coding: utf-8 -*-
# Dars sahifasidagi ks-panel ga PDF havolalari (ko'rish + yuklab olish). PDF yo'q bo'lsa (HEAD 404) — havolalar olib tashlanadi.
A = '''    if (darsRaqam) { h += "<a href='#' class='ks-vz' style='background:#5865f2;border-color:#5865f2'>" + t("vz_btn") + "</a>"; }
'''
B = A + '''    // PDF: ../pdf/<m|a|l><NN>.pdf (_pdf/pdf_qurish.py yaratadi)
    var pdfId = DARS ? (DARS.kalit.charAt(0) + ("0" + DARS.raqam).slice(-2)) : "";
    var PDF_IK = "<svg viewBox='0 0 24 24' width='15' height='15' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6'/></svg>";
    var YUK_IK = "<svg viewBox='0 0 24 24' width='15' height='15' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M12 4v11M7 10l5 5 5-5M5 20h14'/></svg>";
    if (pdfId) {
      h += "<a class='ks-pdf' href='" + ildiz + "pdf/" + pdfId + ".pdf' target='_blank' rel='noopener' title='PDF ko‘rish'>" + PDF_IK + " PDF</a>";
      h += "<a class='ks-pdf' href='" + ildiz + "pdf/" + pdfId + ".pdf' download title='PDF yuklab olish' aria-label='PDF yuklab olish'>" + YUK_IK + "</a>";
    }
'''
C = '''    p.innerHTML = h;
'''
D = C + '''    if (pdfId && window.fetch) {
      fetch(ildiz + "pdf/" + pdfId + ".pdf", { method: "HEAD" }).then(function (r) { if (!r.ok) { throw 0; } })
        .catch(function () { [].forEach.call(p.querySelectorAll(".ks-pdf"), function (x) { x.remove(); }); });
    }
'''
for f in (r"D:/Bahtiyor/Saytlar/_kurslar/_dvigatel/sayt.shablon.js", r"D:/Bahtiyor/Saytlar/dasturlash/sayt.js"):
    s = open(f, encoding="utf-8").read()
    if "ks-pdf" in s:
        print(f, "allaqachon"); continue
    n1, n2 = s.count(A), s.count(C)
    if n1 != 1 or n2 != 1:
        print(f, "MOS EMAS", n1, n2); continue
    s = s.replace(A, B).replace(C, D)
    open(f, "w", encoding="utf-8").write(s)
    print(f, "ok")
