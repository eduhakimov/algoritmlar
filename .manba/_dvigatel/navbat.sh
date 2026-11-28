#!/usr/bin/env bash
# Joylash navbati: navbat.txt dagi "slug|tavsif" qatorlarini birma-bir joylaydi.
# GitHub "too many repositories" cheklovida 15 daqiqa kutib qayta urinadi; kurslar orasida 5 daqiqa tanaffus.
# Navbatga keyin ham qator qo'shish mumkin (skript ishlab turgan paytda ham).
DV="/d/Bahtiyor/Saytlar/_kurslar/_dvigatel"; NAVBAT="$DV/navbat.txt"; LOG="$DV/navbat_log.txt"
cd "$DV"
while true; do
  QATOR=$(grep -v '^\s*$' "$NAVBAT" 2>/dev/null | head -1)
  [ -z "$QATOR" ] && { echo "$(date +%H:%M) navbat bo'sh — tugadi" >> "$LOG"; break; }
  SLUG="${QATOR%%|*}"; TAVSIF="${QATOR#*|}"
  for urinish in $(seq 1 12); do
    python -I qurish.py "$SLUG" >/dev/null 2>&1
    bash joyla.sh "$SLUG" "$TAVSIF" >> "$LOG" 2>&1
    if (cd "/d/Bahtiyor/Saytlar/$SLUG" && git remote get-url origin >/dev/null 2>&1); then
      echo "$(date +%H:%M) JOYLANDI $SLUG https://eduhakimov.github.io/$SLUG/" >> "$LOG"; break
    fi
    echo "$(date +%H:%M) $SLUG: GitHub cheklovi, 15 daqiqadan keyin qayta ($urinish)" >> "$LOG"
    sleep 900
  done
  # navbatdan olib tashlash
  grep -v -F "$QATOR" "$NAVBAT" > "$NAVBAT.tmp"; mv "$NAVBAT.tmp" "$NAVBAT"
  sleep 300
done
