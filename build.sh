#!/bin/sh
# Assemble les fichiers de src/head et src/foot (ordre alphabétique) dans dist/, puis affiche les hash SRI.
set -e
cd "$(dirname "$0")"
for part in head foot; do
  out="dist/bloom-$part.js"
  printf '/* BLOOM – code personnalisé Webflow (%s). Généré par build.sh, ne pas modifier à la main. */\n' "$part" > "$out"
  for f in src/$part/*.js; do
    printf '\n/* --- %s --- */\n' "$(basename "$f")" >> "$out"
    cat "$f" >> "$out"
    printf '\n;\n' >> "$out"
  done
  printf '%s  sha384-%s\n' "$out" "$(openssl dgst -sha384 -binary "$out" | openssl base64 -A)"
done
