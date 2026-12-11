Besorolás: egyértelmű
Méret: kicsi
# Felderítés: I-09 – Háttérszín megváltoztatása

## Összefoglaló
Az igény az oldal háttérszínének fehérre változtatását kéri. A jelenlegi stíluslapban a `body` hátterét a `:root` blokkban definiált `--hatter` CSS-változó állítja be (`#16a34a`, zöld), amelyre a meglévő felületi teszt is kifejezetten ellenőriz. A módosítás kicsi, kizárólag a böngészős stíluslapot és az azt ellenőrző tesztet érinti, technikai akadály nincs.

## Érintett fájlok
- `public/styles.css` – a `:root` blokkban a `--hatter` CSS-változó módosítása fehérre (`#fff` / `#ffffff`)
- `test/keresek.test.js` – a `GET /styles.css` háttérszínt ellenőrző teszt frissítése zöldről fehérre

## Javasolt megközelítés
- A `test/keresek.test.js` „Böngészős felület” blokkjában a jelenlegi zöld háttérszínt vizsgáló tesztet előbb frissíteni kell úgy, hogy fehér `--hatter` értéket (`#fff` vagy `#ffffff`) és a `body` `background: var(--hatter)` szabályát várja el.
- A `public/styles.css` `:root` szabályában a `--hatter` változót fehérre (`#ffffff` vagy a fájlban már használt `#fff` alakra) kell módosítani.
- Más stílus- vagy logikai fájl módosítása nem szükséges.

## Tesztelhetőség
- „Ha fehér a háttér”: a `test/keresek.test.js` `GET /styles.css` HTTP-tesztje (`node --test`) automatikusan ellenőrzi, hogy a kiszolgált stíluslapban a `--hatter` változó fehér színkódra van állítva, és a `body` ezt a változót használja háttérként.

## Kockázatok és kérdések
- A kártyák és a fejléc felülete (`--felulet`) jelenleg szintén fehér (`#fff`); fehér oldalháttér mellett ezeket továbbra is a halványszürke keret (`--keret: #e5e7eb`) választja el a háttértől.
