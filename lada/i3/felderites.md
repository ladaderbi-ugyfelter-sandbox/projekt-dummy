# Felderítés: I-02 – Oldal háttérszínének zöldre váltása

## Összefoglaló
Az igény (GitHub issue #3, `igenyek/I-02.md`) az oldal hátterének zöld színűre módosítását kéri.
A változtatás kizárólag a böngészős felület stíluslapját (`public/styles.css`) és a hozzá tartozó HTTP-tesztet (`test/keresek.test.js`) érinti; a szerveroldali rétegekhez (`src/`) nem kell nyúlni.
A munka **kicsi**, technikai akadály nincs, viszont a pontos zöld árnyalat nincs megadva az igényben.

## Érintett fájlok
- `public/styles.css` – a `:root` blokkban definiált `--hatter` CSS-változó (jelenleg `#f5f7fb`), amelyet a `body` háttérszíne használ.
- `test/keresek.test.js` – a „Böngészős felület” tesztcsoport bővítése a `/styles.css` tartalmának ellenőrzésével.

## Javasolt megközelítés
- A `public/styles.css` fájlban a `--hatter` CSS-változó értékének módosítása olvasható, a meglévő sötét szövegszínnel (`--szoveg: #1f2937`) megfelelő kontrasztot adó világos zöld árnyalatra (pl. `#ecfdf5` vagy `#e8f5e9`), a `body { background: var(--hatter); }` szabály megtartásával.
- A `test/keresek.test.js` „Böngészős felület” csoportjában a `GET /styles.css` válasz szövegében ellenőrizni a `--hatter` új zöld értékét és a `body` háttérszabályát.
- A backend (`src/`), a `public/index.html`, a `public/app.js` és a `package.json` változatlan marad.

## Tesztelhetőség
- **„Ha zöld lett”**: a `test/keresek.test.js` futtatásával (`npm test`) automatikusan ellenőrizhető, hogy a `GET /styles.css` 200-as válasszal szolgálja ki a stíluslapot, a `--hatter` változó az elfogadott zöld színkódot tartalmazza, és a `body` erre hivatkozik.
- A vizuális megjelenés és kontraszt böngészőben történő rövid szemrevételezéssel ellenőrizhető.

## Kockázatok és kérdések
- **Pontos árnyalat:** az igény nem ad meg konkrét színkódot. Megfelel-e egy világos, jó kontrasztú zöld (pl. `#ecfdf5`), vagy élénkebb/sötétebb árnyalat a cél?
- **`.gomb-kis` mellékhatás:** a `public/styles.css`-ben a `.gomb-kis` osztály is `background: var(--hatter)`-t használ, így a `--hatter` módosítása a kis gombok hátterét is zöldre váltja. Maradjon így, vagy kapjon külön háttérszínt?
- **Hatókör:** csak az oldal háttere (`body` / `--hatter`) legyen zöld, vagy az Üdvözlő lap `.hero` szekciójának kék színátmenetét is érinti az igény?
