# Felderítés: I-03 – Legyen Piros

## Összefoglaló
Az igény az alkalmazás oldalhátterének piros színűre állítását kéri. A változtatás kizárólag a böngészős felület stíluslapját (`public/styles.css`) és a hozzá tartozó felületi tesztet (`test/keresek.test.js`) érinti; a backend, az API és az adattárolás változatlan marad. A munka mérete **kicsi**. Technikai akadály nincs, ugyanakkor a pontos piros árnyalat és a kontraszt/olvashatóság kérdése pontosítást igényelhet a jóváhagyótól.

## Érintett fájlok
- `public/styles.css` – a `:root` szakaszban definiált `--hatter` CSS-változó (jelenleg `#f5f7fb`), amelyet a `body` háttérszíneként (és a `.gomb-kis` gombok háttereként) használ az oldal
- `test/keresek.test.js` – a „Böngészős felület” tesztcsoport bővítése a `/styles.css` kiszolgált háttérszínének ellenőrzésére

## Javasolt megközelítés
- Először teszt hozzáadása a `test/keresek.test.js` „Böngészős felület” csoportjához, amely a `GET /styles.css` válaszában ellenőrzi a piros háttérszín beállítását.
- A `public/styles.css` fájlban a `--hatter` változó (vagy közvetlenül a `body` háttérszínének) átállítása a választott piros árnyalatra.
- Ha a `--hatter` változó módosul, érdemes ellenőrizni, hogy a `.gomb-kis` gombok háttere szándékosan változzon-e vele, vagy maradjon semleges színű.

## Tesztelhetőség
- **„Piros lett a szín.”**: automatikusan ellenőrizhető a `test/keresek.test.js` fájlban `supertest` segítségével (`GET /styles.css` válaszszövegében a `--hatter` vagy a `body` `background` deklarációjának vizsgálatával), valamint manuálisan böngészőben mind az Üdvözlő lapon, mind a Kéréskezelő nézeten.

## Kockázatok és kérdések
- **Pontos színárnyalat:** Az igény nem ad meg konkrét színkódot (pl. tiszta `red` / `#dc2626` vs. halványabb piros, mint `#fee2e2`). Melyik árnyalat az elvárt?
- **Olvashatóság és kontraszt:** A `body` szövege (`--szoveg: #1f2937`), a lábléc és a segédszövegek (`--halvany: #6b7280`) sötét/szürke színűek; sötétebb vagy élénk piros háttéren ezek olvashatósága romolhat. Szükséges-e a szövegszínek módosítása, vagy az már hatókörön kívül esik?
- **Mellékhatás a `.gomb-kis` elemre:** A `public/styles.css` jelenleg a `.gomb-kis` osztály hátteréhez is a `--hatter` változót használja; elvárt-e, hogy ezek a gombok is pirosak legyenek, vagy csak a `body` háttere változzon?
