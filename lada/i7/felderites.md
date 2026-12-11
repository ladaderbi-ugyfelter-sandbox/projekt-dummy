# Felderítés: I-05 – Legyen Zöld

## Összefoglaló
Az igény az oldal háttérszínének zöldre állítását kéri. A változás kizárólag a böngészős felület stíluslapját (`public/styles.css`) és a hozzá tartozó felületi tesztet (`test/keresek.test.js`) érinti; a szerveroldali rétegekhez nem kell nyúlni. A munka **kicsi**, technikai akadály nincs, egyedül a pontos zöld árnyalat nincs rögzítve az igényben.

## Érintett fájlok
- `public/styles.css` – a `:root` blokkban lévő `--hatter` CSS-változó jelenleg piros (`#dc2626`), ezt használja a `body` háttérszínként; ennek értéke módosítandó zöldre.
- `test/keresek.test.js` – a „Böngészős felület” tesztcsoportban egy meglévő teszt kifejezetten piros hátteret (`#dc2626`) ellenőriz a `GET /styles.css` válaszban; ezt az új elváráshoz (zöld háttér) kell igazítani.

## Javasolt megközelítés
- A `test/keresek.test.js` vonatkozó tesztjének átírása az új követelményre (zöld `--hatter` érték és `body` háttér-hozzárendelés ellenőrzése).
- A `public/styles.css` fájlban a `--hatter` változó értékének cseréje a jóváhagyott zöld árnyalatra, a többi stílus érintetlenül hagyásával.
- A teljes tesztkészlet futtatása (`npm test`), hogy minden teszt zöld legyen.

## Tesztelhetőség
- **„Zöld lett a háttér”**: automatikusan ellenőrizhető a `test/keresek.test.js` `supertest`-alapú `GET /styles.css` tesztjével, amely ellenőrzi, hogy a `:root` `--hatter` változó a választott zöld színkódot tartalmazza, és a `body` a `var(--hatter)` értéket használja háttérként.

## Kockázatok és kérdések
- **Pontos árnyalat:** Az igény nem ad meg konkrét színkódot (pl. élénk zöld, a meglévő palettához illő `#16a34a` / `#10b981`, vagy világoszöld `#dcfce7`). Melyik árnyalat legyen?
- **Kontraszt és olvashatóság:** A lábléc (`.lablec`) szürke szövegszínt (`--halvany: #6b7280`) használ közvetlenül az oldal hátterén; közepes vagy sötét zöld háttér esetén a lábléc olvashatósága gyenge lehet, ha a szövegszín változatlan marad.
