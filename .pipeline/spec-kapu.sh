#!/usr/bin/env bash
# Gépi spec-kapu (AI nélkül) – Ládaderbi – Ügyféltér projekt.
# Ellenőrzi, hogy az igényfájl kódolásra alkalmas formájú-e. Hiba esetén nem nulla kóddal kilép,
# és a pipeline a felderítő ügynököt el sem indítja (a legolcsóbb token az, amit el sem küldünk).
# Használat: .pipeline/spec-kapu.sh igenyek/I-01.md
set -euo pipefail

fajl="${1:?Használat: spec-kapu.sh <igényfájl.md>}"
MAX_KARAKTER="${SPEC_KAPU_MAX_KARAKTER:-20000}"   # model-routing.yml: kontextus.max_igeny_karakter
KOTELEZO=("Cél" "Háttér" "Elfogadási feltételek" "Előfeltételek" "Hatókörön kívül")

hibak=()
hiba() { hibak+=("$1"); }

[[ "$fajl" =~ ^[A-Za-z0-9/._-]+\.md$ && "$fajl" != *..* ]] || { echo "SPEC-KAPU: érvénytelen fájlnév: $fajl" >&2; exit 2; }
[ -f "$fajl" ] || { echo "SPEC-KAPU: nincs ilyen fájl: $fajl" >&2; exit 2; }

karakter=$(wc -m < "$fajl" | tr -d ' ')
[ "$karakter" -le "$MAX_KARAKTER" ] || hiba "túl hosszú igény ($karakter > $MAX_KARAKTER karakter)"

# 1) Cím: az első nem üres sor "# I-<szám>: <cím>"
elso=$(grep -m1 -v '^[[:space:]]*$' "$fajl" || true)
[[ "$elso" =~ ^\#\ I-[0-9]+:\ .{5,} ]] || hiba "az első sor nem '# I-<szám>: <cím>' formájú"

# 2) Kötelező szakaszok: mindegyik pontosan egyszer, és nem üres
szakasz() {  # a "## <név>" fejléc alatti tartalom a következő "## " fejlécig
  awk -v n="$1" '
    $0 ~ "^## +" n "[[:space:]]*$" { f=1; next }
    /^## / { if (f) exit }
    f' "$fajl"
}
for s in "${KOTELEZO[@]}"; do
  db=$(grep -cE "^## +${s}[[:space:]]*$" "$fajl" || true)
  if [ "$db" -eq 0 ]; then hiba "hiányzó szakasz: '## $s'"; continue; fi
  [ "$db" -eq 1 ] || hiba "többször szereplő szakasz: '## $s'"
  tartalom=$(szakasz "$s" | sed '/^[[:space:]]*$/d; /^[[:space:]]*<!--.*-->[[:space:]]*$/d')
  [ -n "$tartalom" ] || hiba "üres szakasz: '## $s'"
done

# 3) Elfogadási feltételek: legalább egy ellenőrizhető "- [ ]" tétel
ef=$(szakasz "Elfogadási feltételek" | grep -cE '^[[:space:]]*- \[ \] .{5,}' || true)
[ "$ef" -ge 1 ] || hiba "az 'Elfogadási feltételek' alatt nincs '- [ ] ...' tétel"

# 4) Nincs nyitott kérdés vagy kitöltetlen sablonhely
if grep -nE '\b(TODO|TBD|FIXME)\b|\?\?\?|<kitöltendő>' "$fajl" >/dev/null; then
  hiba "kitöltetlen hely (TODO / TBD / FIXME / ??? / <kitöltendő>) a $(grep -nE '\b(TODO|TBD|FIXME)\b|\?\?\?|<kitöltendő>' "$fajl" | cut -d: -f1 | paste -sd, -). sorban"
fi

# 5) Ügyféladat nem kerülhet a gyárba: e-mail-cím és telefonszám-minta tiltott
grep -qE '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}' "$fajl" && hiba "e-mail-cím az igényben (ügyféladat nem kerülhet a pipeline-ba)"
grep -qE '(\+36|06)[ -]?[0-9]{1,2}[ -]?[0-9]{3}[ -]?[0-9]{3,4}' "$fajl" && hiba "telefonszám az igényben (ügyféladat nem kerülhet a pipeline-ba)"

if [ "${#hibak[@]}" -gt 0 ]; then
  echo "SPEC-KAPU: VISSZADOBVA – $fajl"
  for h in "${hibak[@]}"; do echo "  - $h"; done
  exit 1
fi
echo "SPEC-KAPU: RENDBEN – $fajl ($karakter karakter, ${#KOTELEZO[@]} kötelező szakasz, $ef elfogadási feltétel)"
