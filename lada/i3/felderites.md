# Felderítés: I-02 – Oldal háttérszínének libafos zöldre váltása

## Változás a megjegyzés alapján
A jóváhagyói megjegyzés („Legyen libafos zöld”) alapján a korábban javasolt világoszöld árnyalat helyett sárgászöld / olívazöld („libafos zöld”) háttérszínre pontosítottam a megközelítést, és kiegészítettem a kontrasztkockázatot a `body` háttéren megjelenő halvány szövegekre (`.lablec`, `.halvany`).

## Összefoglaló
Az igény (GitHub issue #3, `igenyek/I-02.md`) és a jóváhagyói megjegyzés alapján az oldal hátterét sárgászöld / olívazöld („libafos zöld”) színűre kell módosítani.
A változtatás kizárólag a böngészős felület stíluslapját (`public/styles.css`) és a hozzá tartozó HTTP-tesztet (`test/keresek.test.js`) érinti; a szerveroldali rétegekhez (`src/`) nem kell nyúlni.
A munka **kicsi**, technikai akadály nincs, csupán a pontos hex színkódot és a mellékhatásokat érdemes rögzíteni.

## Érintett fájlok
- `public/styles.css` – a `:root` blokkban definiált `--hatter` CSS-változó (jelenleg `#f5f7fb`), amelyet a `body` háttérszíne használ.
- `test/keresek.test.js` – a „Böngészős felület” tesztcsoport bővítése a `/styles.css` tartalmának ellenőrzésével.

## Javasolt megközelítés
- A `public/styles.css` fájlban a `--hatter` CSS-változó értékének módosítása sárgászöld / olívazöld („libafos zöld”) árnyalatra (pl. `#9ea832` vagy `#a3b13b`), a `body { background: var(--hatter); }` szabály megtartásával.
- A `test/keresek.test.js` „Böngészős felület” csoportjában a `GET /styles.css` válasz szövegében ellenőrizni a `--hatter` új értékét és a `body` háttérszabályát.
- A backend (`src/`), a `public/index.html`, a `public/app.js` és a `package.json` változatlan marad.

## Tesztelhetőség
- **„Ha zöld lett”**: a `test/keresek.test.js` futtatásával (`npm test`) automatikusan ellenőrizhető, hogy a `GET /styles.css` 200-as válasszal szolgálja ki a stíluslapot, a `--hatter` változó az elfogadott zöld színkódot tartalmazza, és a `body` erre hivatkozik.
- A vizuális megjelenés és olvashatóság böngészőben történő rövid szemrevételezéssel ellenőrizhető.

## Kockázatok és kérdések
- **Pontos hex színkód:** megfelel-e a javasolt `#9ea832` (vagy `#a3b13b`), esetleg más konkrét hex kód a cél?
- **Szövegkontraszt:** a `body` háttéren közvetlenül megjelenő halvány szövegek (pl. `.lablec`, `.halvany`, amelyek `--halvany: #6b7280` színt használnak) olvashatósága csökkenhet közepesen sötét olívazöld háttéren. Szükséges-e ezek színét igazítani?
- **`.gomb-kis` mellékhatás:** a `public/styles.css`-ben a `.gomb-kis` osztály is `background: var(--hatter)`-t használ, így a kis gombok háttere is erre a színre vált. Maradjon így, vagy kapjon külön háttérszínt?
- **Hatókör:** csak az oldal háttere (`body` / `--hatter`) változzon, vagy az Üdvözlő lap `.hero` szekciójának kék színátmenete is?
