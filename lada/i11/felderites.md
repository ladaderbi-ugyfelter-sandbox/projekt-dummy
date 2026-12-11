Besorolás: egyértelmű
Méret: kicsi
# Felderítés: I-08 – Napocska emoji az Üdvözlő lap szövegében

## Összefoglaló
Az igény egy napocska emoji (`☀️`) elhelyezését kéri az alkalmazás felületének szövegében.
A böngészős felület jelenleg kizárólag az Üdvözlő lapot (`public/index.html`) jeleníti meg,
így a változtatás csak ezt a statikus HTML-fájlt és a hozzá tartozó felületi tesztet érinti.
A munka kicsi, háttérrendszert, API-t vagy csomagfüggőséget nem érint, és nincs technikai akadálya.

## Érintett fájlok
- `public/index.html` – napocska emoji (`☀️`) elhelyezése az Üdvözlő lap szövegében (pl. a főcím végén vagy a bevezető bekezdésben)
- `test/keresek.test.js` – a „Böngészős felület” tesztcsoport bővítése a napocska emoji megjelenésének ellenőrzésére

## Javasolt megközelítés
- Az Üdvözlő lap (`#udvozlo-lap`) szövegébe – például a `#udvozlo-cim` főcím végére vagy a `.hero-bevezeto` bekezdésbe – egyetlen napocska emoji (`☀️`) beszúrása úgy, hogy a meglévő címszöveg változatlanul megmaradjon.
- A meglévő tesztcsoport (`Böngészős felület`) kiegészítése egy ellenőrzéssel, amely a `GET /` HTML-válaszában ellenőrzi a napocska emoji jelenlétét.

## Tesztelhetőség
- „Napocska emoji a szövegben”: a `test/keresek.test.js` „Böngészős felület” tesztcsoportjában `GET /` kéréssel automatikusan ellenőrizhető, hogy a válasz szövege tartalmazza a `☀️` karaktert, miközben a meglévő felületi tesztek is zöldek maradnak.

## Kockázatok és kérdések
- Az igény nem jelöli meg pontosan, az Üdvözlő lap melyik szövegrészébe kerüljön a napocska („valahol”); alapértelmezettként a főcím (`#udvozlo-cim`) vége vagy a bevezető szöveg (`.hero-bevezeto`) javasolt, így a meglévő tesztillesztés sem törik el.
