# Felderítés: I-04 – Legyen piros

## Összefoglaló
Az igény az oldal hátterének pirosra állítását kéri (`igenyek/I-04.md`, GitHub issue #5). A változás kizárólag a böngészős felület stíluslapját (`public/styles.css`) és a hozzá tartozó felületi tesztet (`test/keresek.test.js`) érinti; a szerveroldali rétegekhez (`src/`) és az API-hoz nem kell nyúlni. A munka mérete **kicsi**, technikai akadály nincs, viszont a pontos piros árnyalat és az esetleges mellékhatások (kontraszt, `.gomb-kis` háttere) tisztázást igényelnek.

## Érintett fájlok
- `public/styles.css` – a `:root`-ban definiált `--hatter` CSS-változó (`#f5f7fb`) adja a `body` hátterét (`background: var(--hatter)`), de ugyanezt a változót használja a `.gomb-kis` is.
- `test/keresek.test.js` – a „Böngészős felület” tesztcsoport bővítése a `GET /styles.css` válaszban szereplő piros háttérszín ellenőrzésére.

## Javasolt megközelítés
- A `public/styles.css` fájlban a `body` hátterét adó `--hatter` változó (vagy közvetlenül a `body` `background` tulajdonsága) átállítása a jóváhagyott piros árnyalatra.
- Ha a `.gomb-kis` gomb hátterének nem szabad pirosra változnia, érdemes különválasztani a `body` hátterétől (pl. saját háttérszínnel).
- A `test/keresek.test.js` fájlban előbb teszt írása a `GET /styles.css` végpontra, amely ellenőrzi a piros háttérszín jelenlétét a stíluslapban.

## Tesztelhetőség
- **Piros az oldal háttere**: automatikusan ellenőrizhető a `test/keresek.test.js` „Böngészős felület” csoportjában `supertest` segítségével (`GET /styles.css` → 200, a CSS-válasz tartalmazza a piros háttérszín-definíciót a `body`-ra / `--hatter` változóra).

## Kockázatok és kérdések
- **Pontos árnyalat**: az igény nem ad meg konkrét színkódot (pl. élénk piros `#dc2626` / `red`, vagy halványabb piros `#fee2e2`). Melyik árnyalat az elvárt?
- **Olvashatóság és kontraszt**: a `#keresek-lap` címsorai (`--szoveg: #1f2937`), a `.halvany` és a `.lablec` (`--halvany: #6b7280`) közvetlenül a `body` hátterén jelennek meg; élénk/sötét piros háttéren romolhat a kontraszt.
- **Mellékhatás a `.gomb-kis` elemre**: a `.gomb-kis` jelenleg szintén `var(--hatter)`-t használ; maradjon-e az eredeti világos háttere, vagy változzon együtt az oldal hátterével?
