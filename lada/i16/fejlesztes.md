# Fejlesztés: I-11 – Állapotjelző felirat eltávolítása

## Összefoglaló
Az elfogadott igénynek és felderítésnek megfelelően eltávolítottam az Üdvözlő lapról a „Rendszer működik · v0.1.0” állapotjelző feliratot és a hozzá tartozó böngészős állapotellenőrzést. A `GET /api/health` háttérvégpont és annak API-tesztje változatlan maradt.

## Módosított fájlok
- `public/index.html` – a `.hero-sor` konténer és a benne lévő `#egeszseg` állapotjelző elem eltávolítása.
- `public/app.js` – az `egeszsegEllenorzes`, az `api` segédfüggvény és a `/api/health` hívás eltávolítása; a menüpont aktív állapotának beállítása megmaradt.
- `test/keresek.test.js` – a „Böngészős felület” tesztek frissítése annak ellenőrzésére, hogy a `/` nem tartalmazza az `id="egeszseg"` és `Állapot ellenőrzése` elemeket, a `/app.js` pedig nem tartalmazza a `Rendszer működik` szöveget és a `/api/health` hívást.

## Teszteredmény
`npm test`: tests 20 · pass 20 · fail 0
Módosított tesztek: `GET / → az Üdvözlő lap a kezdőképernyő`, `a stíluslap és a böngészős szkript kiszolgálva`.
