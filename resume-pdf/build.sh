#!/bin/sh
# Prints resume.html to a one-page PDF with Chrome. Usage: build.sh <output.pdf> [phone]
# The site copy is built without a phone number; pass one only for a copy you send privately.
set -e
cd "$(dirname "$0")"
out="$1"; phone="$2"; tmp="$(mktemp -d)"
if [ -n "$phone" ]; then sed "s|<!--PHONE-->|<span>$phone</span>|" resume.html > "$tmp/r.html"; else cp resume.html "$tmp/r.html"; fi
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$out" "file://$tmp/r.html" 2>/dev/null
rm -rf "$tmp"
