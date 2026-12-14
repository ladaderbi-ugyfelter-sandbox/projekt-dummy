Besorolás: bizonytalan
Méret: kicsi
# Felderítés: I-12 – Pont a szöveg végére

## Összefoglaló
Az igény egyetlen mondata („Írj a szöveg végére egy pontot.”) nem nevezi meg, hogy az Üdvözlő lap (`public/index.html`) melyik szövegéről van szó. A bevezető bekezdés és a három kártya szövege már most is pontra végződik; pont nélküli elemek a lábléc (`csak szintetikus adat`), a hero felirat (`Üdvözlő lap`), illetve a főcím (`…projektben!`). A munka mérete kicsi, de a célpont tisztázása nélkül nem dönthető el biztosan, mit kell módosítani.

## Érintett fájlok
- `public/index.html` – a választott felületi szöveg végére kerül a pont
- `test/keresek.test.js` – a `Böngészős felület` tesztcsoport bővítése (vagy főcím esetén frissítése) a pont meglétének ellenőrzésére

## Javasolt megközelítés
- A jóváhagyó visszajelzése alapján azonosítani a pontos szövegelemet a `public/index.html` fájlban.
- Előbb a `test/keresek.test.js` fájlban felvenni a választott szöveg végén lévő pontot ellenőrző tesztet.
- Ezután elvégezni a szövegmódosítást a `public/index.html` fájlban.

## Tesztelhetőség
- A `GET /` válasz HTML-törzsén végzett regex-illesztéssel (`test/keresek.test.js`, `Böngészős felület` csoport) automatikusan ellenőrizhető, hogy a választott szöveg végén ott van-e a pont.

## Kockázatok és kérdések
- Nem egyértelmű, melyik szöveg végére kerüljön a pont (`lada/i18/kerdes.json` mellékelve). Ha a főcím (`#udvozlo-cim`) módosulna, a meglévő `test/keresek.test.js` 137. sorának elvárását is hozzá kell igazítani.
