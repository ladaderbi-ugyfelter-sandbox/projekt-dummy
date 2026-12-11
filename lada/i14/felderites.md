Besorolás: egyértelmű
Méret: kicsi
# Felderítés: I-10 – Háttérszín

## Összefoglaló
Az igény az oldal háttérszínének törtfehérre módosítását kéri, a pontos színkód meghatározásával együtt. A háttérszínt a `public/styles.css` fájlban a `--hatter` CSS-változó vezérli (jelenleg `#fff`), amelyet a `body` elem használ. A munka kicsi: mindössze a stíluslap és az azt ellenőrző meglévő HTTP-teszt frissítését igényli. Technikai akadály nincs, backendet és üzleti logikát nem érint.

## Érintett fájlok
- `public/styles.css` – a `:root` blokkban lévő `--hatter` CSS-változó értékének módosítása `#fff`-ről törtfehérre (javasolt: `#f8f7f4`)
- `test/keresek.test.js` – a `GET /styles.css → fehér az oldal háttere` teszt frissítése az új törtfehér színkódra és megnevezésre

## Javasolt megközelítés
- A törtfehér háttérszínhez a `#f8f7f4` (meleg törtfehér) árnyalat meghatározása, amely finoman elválik a fehér kártya- és fejlécfelületektől (`--felulet: #fff`), miközben megőrzi a `--szoveg` (`#1f2937`) szövegszínnel a magas kontrasztot.
- A `test/keresek.test.js` fájlban a meglévő háttérszín-teszt frissítése először az új `--hatter` értékre, változatlanul hagyva a `body { ... background: var(--hatter) }` ellenőrzést.
- A `public/styles.css` fájlban a `--hatter` változó átírása `#f8f7f4`-re, a többi változó (`--felulet`, `--keret` stb.) érintetlenül hagyásával.

## Tesztelhetőség
- A „A háttérszín megváltozik.” elfogadási feltétel automatikusan ellenőrizhető a `test/keresek.test.js` „Böngészős felület” tesztcsoportjában a `GET /styles.css` válaszában: a `--hatter` változó értéke `#f8f7f4` (nem `#fff`), és a `body` továbbra is a `var(--hatter)` változót használja.

## Kockázatok és kérdések
- Nincs.
