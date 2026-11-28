#!/usr/bin/env bash
# Kurs reposiga keyingi versiya tegini qo'yadi va yuboradi: v1.0 -> v1.1 -> v1.2 ...
# Foydalanish: bash versiya.sh <slug> "<o'zgarish izohi>"
# Foydalanuvchi qoidasi: har bir yangilanish GitHub'da yangi versiya bilan saqlanadi.
set -e
SLUG="$1"; IZOH="${2:-Yangilanish}"
cd "/d/Bahtiyor/Saytlar/$SLUG"
AN="Bahtiyorjon Hakimov"; AE="258009478+eduhakimov@users.noreply.github.com"
git fetch -q --tags origin 2>/dev/null || true
# HEAD allaqachon teg olgan bo'lsa — yangi teg kerak emas
if git describe --exact-match --tags HEAD >/dev/null 2>&1; then echo "versiya: $(git describe --exact-match --tags HEAD) (o'zgarmadi)"; exit 0; fi
OXIRGI=$(git tag -l 'v[0-9]*.[0-9]*' | sort -V | tail -1)
if [ -z "$OXIRGI" ]; then YANGI="v1.0"; else
  KATTA=${OXIRGI#v}; KATTA=${KATTA%%.*}; KICHIK=${OXIRGI##*.}; YANGI="v$KATTA.$((KICHIK+1))"; fi
git -c user.name="$AN" -c user.email="$AE" tag -a "$YANGI" -m "$YANGI — $IZOH"
git push -q origin "$YANGI"
# GitHub Release (bo'lmasa ham davom etadi)
gh release create "$YANGI" -R "eduhakimov/$SLUG" --title "$YANGI" --notes "$IZOH" >/dev/null 2>&1 && R="release bor" || R="release yaratilmadi"
echo "versiya: $YANGI ($R)"
