# Architektúra – fejlesztői és ügynöki útmutató

Ez a dokumentum embereknek és MI-ügynököknek egyaránt szól: mielőtt a kódhoz nyúlsz, olvasd el.
Az alkalmazás szándékosan kicsi, és egy széles körben dokumentált, stabil keretre épül:
**[Express 5](https://expressjs.com/)** (szerver), **[node:test](https://nodejs.org/api/test.html)**
(beépített tesztfuttató) és **[supertest](https://github.com/ladjs/supertest)** (HTTP-tesztek).
A böngészős felület keretrendszer nélküli HTML + CSS + JavaScript.

## Gyors kezdés

```bash
npm ci          # függőségek telepítése a package-lock.json alapján
npm start       # szerver: http://localhost:3000  (más port: PORT=4000 npm start)
npm run dev     # ugyanez, fájlmódosításkor automatikus újraindítással
npm test        # összes teszt (node --test)
```

A kezdőképernyő (`/`) az **Üdvözlő lap**; innen a „Tovább a Kéréskezelőhöz” gomb vagy a felső menü
visz a **Kéréskezelő** nézetre (`/#keresek`).

## Mappaszerkezet

```
src/
  server.js                 belépési pont: elindítja a szervert (PORT || 3000)
  app.js                    createApp(): middleware-ek, statikus felület, /api útvonalak, hibakezelő
  errors.js                 AppHiba: hiba HTTP-állapotkóddal
  routes/keresek.js         Express Router: /api/health és /api/keresek végpontok
  services/keresService.js  üzleti szabályok és validáció
  store/keresStore.js       memóriabeli adattár (reset() a tesztekhez)
public/
  index.html                Üdvözlő lap + Kéréskezelő nézet (hash-navigáció)
  styles.css                stílus
  app.js                    böngészős logika: fetch hívások az API felé
test/
  keresek.test.js           logikai és HTTP-tesztek a createApp() ellen
```

## Rétegek és határaik

A kérés útja: **böngésző → route → service → store**. Minden réteg csak az alatta lévőt hívja.

| Réteg | Feladata | Amit NEM csinál |
|---|---|---|
| `public/` | megjelenítés, felhasználói műveletek, `fetch` az `/api` felé | nem tárol üzleti szabályt; minden adat az API-ból jön |
| `routes/` | paraméterek kiolvasása a kérésből, service hívása, JSON-válasz, HTTP-kód | nincs benne validáció vagy üzleti döntés; nincs `try/catch` (az Express 5 a hibát a központi kezelőhöz továbbítja) |
| `services/` | validáció, állapotszabályok, hibák (`AppHiba`) | nem ismeri a `req`/`res` objektumot, így HTTP nélkül tesztelhető |
| `store/` | adatok tárolása és visszaadása (másolatként) | nincs benne szabály; ha adatbázis jön, csak ezt kell cserélni |

Központi hibakezelés (`src/app.js`): minden hiba egységes `{ "hiba": "<magyar üzenet>" }` JSON-válasz lesz.
`AppHiba` → a megadott kód; hibás JSON-törzs → 400; minden más → 500.

## API

| Metódus és útvonal | Leírás | Válasz |
|---|---|---|
| `GET /api/health` | életjel (az Üdvözlő lap állapotjelzője használja) | 200 `{ allapot, szolgaltatas, verzio, ido }` |
| `GET /api/keresek` | összes kérés; opcionális szűrés: `?allapot=beadva\|folyamatban\|lezarva` | 200 tömb; 400 ismeretlen állapotra |
| `GET /api/keresek/:id` | egy kérés | 200; 400 hibás azonosító; 404 nincs ilyen |
| `POST /api/keresek` | új kérés: `{ "cim": "...", "leiras": "..." }` (a cím kötelező, max. 120 karakter) | 201 az új kérés; 400 validációs hiba |
| `PATCH /api/keresek/:id/allapot` | állapotváltás: `{ "allapot": "lezarva" }`, üres törzs = következő állapot | 200; 400; 404 |

Egy kérés alakja: `{ id, cim, leiras, allapot, letrehozva }`; az állapot körforgása:
`beadva → folyamatban → lezarva → beadva`.

## Új végpont hozzáadása (lépésről lépésre)

1. **Teszt előbb:** írd meg a várt viselkedést a `test/keresek.test.js`-ben (`request(app).get(...)`).
2. **Service:** tedd a logikát egy új, exportált függvénybe a `src/services/keresService.js`-ben; hibánál `throw new AppHiba(400, '...')`.
3. **Route:** a `src/routes/keresek.js`-ben egy sor: `router.get('/keresek/valami', (req, res) => res.json(keresService.valami()))`.
   Fix útvonalat (pl. `/keresek/osszesites`) a paraméteres `/keresek/:id` **elé** kell írni, különben az `:id` elnyeli.
4. **Dokumentáció:** egészítsd ki a fenti API-táblázatot.
5. `npm test` – minden teszt zöld legyen.

## Új felületi funkció hozzáadása

1. Jelölő a `public/index.html` megfelelő nézetébe (`#udvozlo-lap` vagy `#keresek-lap`).
2. Logika a `public/app.js`-be: adat csak az `api()` segédfüggvényen keresztül; felhasználói szöveget
   `textContent`-tel írj (ne `innerHTML`-lel).
3. Stílus a `public/styles.css`-be, a meglévő CSS-változókkal (`--fo`, `--keret` stb.).
4. Ha a felület új HTML-elemére a tesztnek is figyelnie kell, bővítsd a „Böngészős felület” tesztcsoportot.

## Szabályok (embernek és ügynöknek)

- Minden felhasználói szöveg, kódazonosító és megjegyzés magyar.
- Csak szintetikus adat; valódi ügyféladat, titok vagy kulcs nem kerülhet a repóba.
- Új csomagot csak indokolt esetben, az igényben jóváhagyva vegyél fel; a `package-lock.json` mindig legyen commitolva.
- A tesztet gyengíteni tilos; hibajavításhoz előbb a hibát kimutató teszt készül.
- A változás csak azt tartalmazza, amit az elfogadott igény (`igenyek/`) kér. A pipeline szabályai: `.pipeline/`.
