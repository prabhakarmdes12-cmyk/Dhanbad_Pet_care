#!/usr/bin/env bash
# E2E smoke — representative wired-workflow checks (Phases 2–9).
# Usage: BASE=http://localhost:3000 bash scripts/e2e-smoke.sh
set -euo pipefail
BASE="${BASE:-http://localhost:3000}"
JAR="$(mktemp)"
trap 'rm -f "$JAR" /tmp/dpc_e2e_*.json' EXIT
py() { python3 -c "import sys,json; print(json.load(sys.stdin)$1)"; }
post() { curl -s -X POST "$BASE$1" -H "Content-Type: application/json" ${3:+-H "x-forwarded-for: $3"} -d "$2"; }

echo "1. health"
for r in / /care /shop /service-area /community-care/qr /sitemap.xml /robots.txt; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "$BASE$r"); echo "   $r -> $code"; [ "$code" = 200 ] || exit 1
done

echo "2. auth (register -> OTP verify sets session -> password login -> me)"
EMAIL="e2e-$(date +%s)@test.local"
PHONE="98$(date +%s | tail -c 9)"   # unique 10-digit per run (duplicate phone = 409)
REG=$(post /api/auth/register "{\"name\":\"E2E Test\",\"email\":\"$EMAIL\",\"phone\":\"$PHONE\",\"password\":\"Passw0rd!\",\"consent\":{\"terms\":true,\"privacy\":true}}")
CHALLENGE=$(echo "$REG" | py "['challengeId']")
CODE=$(echo "$REG" | py "['devCode']")
[ -n "$CHALLENGE" ] && [ -n "$CODE" ] || { echo "   register failed: $REG"; exit 1; }
V=$(curl -s -c "$JAR" -X POST "$BASE/api/auth/otp/verify" -H "Content-Type: application/json" \
  -d "{\"challengeId\":\"$CHALLENGE\",\"code\":\"$CODE\"}")
echo "$V" | grep -q '"ok":true' || { echo "   verify failed: $V"; exit 1; }
# Password login issues a login challenge (OTP), proving credentials work.
L=$(post /api/auth/login "{\"identifier\":\"$EMAIL\",\"password\":\"Passw0rd!\"}")
echo "$L" | grep -q '"challengeId"' || { echo "   login failed: $L"; exit 1; }
ME=$(curl -s -b "$JAR" "$BASE/api/auth/me")
echo "$ME" | grep -q "$EMAIL" || { echo "   session failed: $ME"; exit 1; }
echo "   ok"

echo "3. pets"
PET=$(curl -s -b "$JAR" -X POST "$BASE/api/pets" -F name=Momo -F type=dog -F gender=male)
PID=$(echo "$PET" | py "['pet']['id']")
[ -n "$PID" ] || { echo "   pet create failed"; exit 1; }
echo "   created $PID"

echo "4. cart quote"
Q=$(post /api/cart/quote '{"items":[{"sku":"SKU-DEMO-001","qty":1}],"locality":"Hirapur"}')
echo "$Q" | py "['quote']['totalInr']" >/dev/null 2>&1 || { echo "   quote failed: $Q"; exit 1; }
echo "   ok"

echo "5. orders (anon must be rejected)"
ANON=$(curl -s -o /dev/null -w '%{http_code}' -X POST "$BASE/api/orders" -H "Content-Type: application/json" -d '{}')
[ "$ANON" = 401 ] || { echo "   expected 401, got $ANON"; exit 1; }
echo "   401 ok"

echo "6. leads"
L=$(post /api/leads '{"kind":"coverage","name":"E2E Lead","contact":"9800000002","locality":"Dhaiya","consent":true}' 10.77.0.1)
echo "$L" | py "['ok']" | grep -qi true || { echo "   lead failed"; exit 1; }
echo "   201 ok"

echo "7. community QR (requires authed + flag)"
T=$(curl -s -b "$JAR" -X POST "$BASE/api/qr/tags" -H "Content-Type: application/json" -H "x-forwarded-for: 10.77.0.2" \
  -d '{"species":"cat","area":"Hirapur","channel":"helpdesk","consent":true}')
QC=$(echo "$T" | py "['code']")
[ -n "$QC" ] || { echo "   issue failed: $T"; exit 1; }
SCAN=$(curl -s "$BASE/community-care/qr/$QC")
echo "$SCAN" | grep -q "Community tag" || { echo "   scan page failed"; exit 1; }
# Privacy: no standalone 10-digit mobile on a helpdesk scan page
# (site footer's own 12-digit support number and timestamps are fine).
echo "$SCAN" | python3 -c "
import re, sys
html = sys.stdin.read()
# guardian numbers never exist for helpdesk; flag any standalone 10-digit run
leak = re.search(r'(?<!\d)[6-9]\d{9}(?!\d)', html)
sys.exit(1 if leak else 0)
" || { echo "   PRIVACY LEAK: standalone mobile number on scan page"; exit 1; }
R=$(post "/api/qr/$QC/report" '{"reason":"other","details":"e2e"}' 10.77.0.3)
echo "$R" | py "['ok']" | grep -qi true || { echo "   report failed"; exit 1; }
echo "   issue/scan/report ok ($QC)"

echo "ALL E2E CHECKS PASSED"
