Besorolás: egyértelmű
Méret: kicsi
# Felderítés: I-11 – Állapotjelző felirat eltávolítása

## Összefoglaló
Az igény az Üdvözlő lapon megjelenő „Rendszer működik · v0.1.0” állapotjelző felirat eltüntetését kéri, mert az megtévesztő. A változtatás csak a böngészős felületet (`public/index.html`, `public/app.js`, opcionálisan a használaton kívülivé váló CSS-osztályok a `public/styles.css`-ben) és a kapcsolódó felületi tesztet (`test/keresek.test.js`) érinti; a háttérrendszer `GET /api/health` végpontja érintetlen marad. A munka kicsi és egyértelmű, technikai akadály nincs.

## Érintett fájlok
- `public/index.html` – a `#egeszseg` állapotjelző elem és az azt tartalmazó üres `.hero-sor` konténer eltávolítása az Üdvözlő lapról
- `public/app.js` – az `egeszsegEllenorzes` függvény, a `/api/health` hívás és a `Rendszer működik` felirat eltávolítása
- `test/keresek.test.js` – a böngészős felület tesztjeinek frissítése: annak ellenőrzése, hogy sem a HTML (`id="egeszseg"`), sem a JS (`Rendszer működik`) nem tartalmazza az állapotjelzőt, valamint a régi `/api/health` JS-ellenőrzés kiváltása

## Javasolt megközelítés
- Előbb a `test/keresek.test.js` „Böngészős felület” tesztcsoportjában írjuk elő, hogy a `/` válasza nem tartalmazza az `id="egeszseg"` elemet, és a `/app.js` nem tartalmazza a `Rendszer működik` szöveget (a korábbi `/api/health` jelenlétét elváró sort ennek megfelelően cseréljük).
- A `public/index.html` fájlból távolítsuk el a `.hero-sor` blokkot a benne lévő `#egeszseg` elemmel együtt.
- A `public/app.js` fájlból távolítsuk el az `egeszsegEllenorzes` függvényt, annak meghívását és a már nem használt `api` segédfüggvényt, megtartva a menüpont aktív állapotának beállítását.
- A `src/routes/keresek.js` `GET /api/health` végpontja és annak API-tesztje maradjon változatlan, mert az igény csak a felületi felirat eltüntetését kéri.

## Tesztelhetőség
- Az elfogadási feltétel („Eltűnik ez a felirat: Rendszer működik · v0.1.0”) automatikusan ellenőrizhető a `node --test` (`npm test`) futtatásával a `test/keresek.test.js` „Böngészős felület” blokkjában:
  - `GET /` nem tartalmazza az `id="egeszseg"` vagy `Állapot ellenőrzése` szöveget;
  - `GET /app.js` nem tartalmazza a `Rendszer működik` szöveget és nem hívja a `/api/health` végpontot.
- A meglévő API- és üzleti logikai tesztek (beleértve a `GET /api/health → 200, ok` tesztet) továbbra is zöldek maradnak.

## Kockázatok és kérdések
- Nincs.
