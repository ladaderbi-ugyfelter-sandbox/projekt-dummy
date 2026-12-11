# Fejlesztés: I-04 – Legyen piros

## Összefoglaló
Az oldal hátterét adó `--hatter` CSS-változót pirosra (`#dc2626`) állítottam a `public/styles.css` fájlban, a meglévő színpalettában már szereplő piros árnyalatot választva a felderítésben nyitva hagyott árnyalat-kérdésre. A `.gomb-kis` gomb hátterét leválasztottam a `--hatter` változóról (`#f5f7fb`), hogy a kis gombok szövege továbbra is olvasható maradjon. A változtatást megelőzően automatikus teszttel rögzítettem az elvárt piros háttérszínt.

## Módosított fájlok
- `public/styles.css` – a `:root` `--hatter` változó `#dc2626`-ra módosítva; `.gomb-kis` háttere `#f5f7fb`-re rögzítve.
- `test/keresek.test.js` – új teszt a „Böngészős felület” csoportban (`GET /styles.css → piros az oldal háttere`).

## Teszteredmény
tests 20 · pass 20 · fail 0
- Új teszt: `Böngészős felület > GET /styles.css → piros az oldal háttere`
