Besorolás: egyértelmű
Méret: kicsi
# Felderítés: I-12 – Pont a szöveg végére

## Változás a megjegyzés alapján
A jóváhagyói válasz tisztázta, hogy a pont az Üdvözlő lap hero feliratának (`.hero-felirat`) végére kerül (`Üdvözlő lap.`). A besorolás `egyértelmű`-re változott, a `lada/i18/kerdes.json` törölve lett, és a terv a konkrét elemre pontosodott.

## Összefoglaló
Az igény az Üdvözlő lap (`public/index.html`) hero feliratának szövegét („Üdvözlő lap”) egészíti ki egy záró ponttal („Üdvözlő lap.”). Csak a statikus HTML felület és a böngészős felület tesztje érintett, backend- vagy API-változás nem szükséges. A munka mérete kicsi, nincs akadály vagy nyitott kérdés.

## Érintett fájlok
- `public/index.html` – a `.hero-felirat` elem szövegének módosítása `Üdvözlő lap.` alakra
- `test/keresek.test.js` – a `Böngészős felület` tesztcsoport bővítése a hero felirat záró pontjának ellenőrzésére

## Javasolt megközelítés
- Előbb a `test/keresek.test.js` fájl `Böngészős felület` csoportjában ellenőrizni, hogy a `GET /` válasz tartalmazza a ponttal végződő `.hero-felirat` elemet.
- Ezután a `public/index.html` fájlban a `.hero-felirat` szövegének végére felvenni a pontot (a felső navigációs menü `Üdvözlő lap` linkjét változatlanul hagyva).
- Lefuttatni a tesztkészletet (`npm test`), hogy minden meglévő és új teszt zöld legyen.

## Tesztelhetőség
- Az elfogadási feltétel („Ott a pont.”) a `GET /` HTML-válaszán végzett illesztéssel automatikusan ellenőrizhető a `test/keresek.test.js` `Böngészős felület` tesztcsoportjában.

## Kockázatok és kérdések
- Nincs.
