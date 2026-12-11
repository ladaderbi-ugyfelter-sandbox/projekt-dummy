# Fejlesztés: I-05 – Legyen Zöld

## Összefoglaló
Az igény és a felderítés alapján az oldal háttérszínét zöldre állítottuk a `public/styles.css` `:root` blokkjának `--hatter` változójában, a hozzá tartozó felületi tesztet pedig ehhez igazítottuk. Mivel a felderítés nyitva hagyta a pontos árnyalatot, a meglévő palettához (korábbi `#dc2626`, `--fo: #2563eb`) közvetlenül illeszkedő `#16a34a` zöld színt választottuk, más stílust nem módosítottunk.

## Módosított fájlok
- `test/keresek.test.js` – a `GET /styles.css → zöld az oldal háttere` teszt a `#16a34a` `--hatter` értéket és a `body` `var(--hatter)` használatát ellenőrzi.
- `public/styles.css` – a `:root` `--hatter` CSS-változó értéke `#dc2626`-ról `#16a34a`-ra módosult.

## Teszteredmény
tests 20 · pass 20 · fail 0 (`npm test`, 3 tesztcsoport).
Módosított teszt: `Böngészős felület` → `GET /styles.css → zöld az oldal háttere`.
