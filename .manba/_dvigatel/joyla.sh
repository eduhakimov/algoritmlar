#!/usr/bin/env bash
# Fanni GitHub Pages'ga joylash: bash joyla.sh <slug> "<repo tavsifi>"
set -e
SLUG="$1"; TAVSIF="$2"
cd "/d/Bahtiyor/Saytlar/$SLUG"
AN="Bahtiyorjon Hakimov"; AE="258009478+eduhakimov@users.noreply.github.com"
if [ ! -d .git ]; then git init -b main -q; fi
# Har bir dars uchun PDF (faqat yangi/o'zgarganlari; xato bo'lsa joylash to'xtamaydi)
python -X utf8 /d/Bahtiyor/Saytlar/_pdf/pdf_qurish.py "$SLUG" >/dev/null 2>&1 && echo "pdf: $(ls pdf 2>/dev/null | wc -l) ta" || echo "pdf: o'tkazib yuborildi"
git add -A
if ! git diff --cached --quiet; then
  git -c user.name="$AN" -c user.email="$AE" commit -q -m "$TAVSIF" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
fi
if ! git remote get-url origin >/dev/null 2>&1; then
  gh repo create "eduhakimov/$SLUG" --public --description "$TAVSIF" --homepage "https://eduhakimov.github.io/$SLUG/" --source . --remote origin --push >/dev/null
  gh api -X POST "repos/eduhakimov/$SLUG/pages" -f "source[branch]=main" -f "source[path]=/" >/dev/null
else
  git push -q
fi
for i in $(seq 1 40); do s=$(gh api "repos/eduhakimov/$SLUG/pages" --jq .status 2>/dev/null || true); if [ "$s" = "built" ]; then break; fi; sleep 10; done
bash "/d/Bahtiyor/Saytlar/_kurslar/_dvigatel/versiya.sh" "$SLUG" "$TAVSIF"
echo "pages: $s  http: $(curl -s -o /dev/null -w '%{http_code}' https://eduhakimov.github.io/$SLUG/)  fayllar: $(git ls-files | wc -l)"
