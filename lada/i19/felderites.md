Besorolás: bizonytalan
Méret: közepes
# Felderítés: I-13 – Támogatói munkatér / ügyfelek keresés

## Összefoglaló
Az igény a „Támogatói munkatér” „ügyfelek” menüpontjába kér keresési lehetőséget, az elfogadási feltétel szerint valamelyik felső sarokban megjelenő kereső gombbal. A repóban jelenleg sem „Támogatói munkatér”, sem „ügyfelek” menüpont vagy nézet nem létezik: a `public/index.html` csak az Üdvözlő lapot tartalmazza, a háttér (`src/`) pedig csak a kéréskezelő (`keresek`) végpontjait. Emiatt tisztázás szükséges, hogy új, szintetikus ügyféllista nézetet kell-e létrehozni, csak a meglévő fejlécbe kerüljön kereső gomb, vagy az igény másik rendszerre vonatkozott. A munka mérete a döntéstől függően kicsi–közepes.

## Érintett fájlok
- `public/index.html` – felső sarokban elhelyezett kereső gomb (és döntéstől függően új Ügyfelek menüpont/nézet) jelölője
- `public/app.js` – kereső gomb eseménykezelése, keresőmező/szűrés logikája (döntéstől függően nézetváltás)
- `public/styles.css` – kereső gomb és esetleges keresősáv/nézet stílusa a meglévő CSS-változókkal
- `test/keresek.test.js` – automatizált teszt a kereső gomb megjelenésére (és az esetleges új nézetre/API-ra)

## Javasolt megközelítés
- A jóváhagyói döntés után a választott hatókör szerint bővítjük a felületet:
  - Ha új szintetikus Ügyfelek nézet is készül: menüpont és nézet felvétele a `public/index.html`-be, szintetikus ügyféladatok kiszolgálása/szűrése, valamint kereső gomb a felső sarokban.
  - Ha csak a meglévő fejléc bővül: kereső gomb elhelyezése a fejléc jobb felső sarkában a meglévő stílusrendszerrel.
- Kizárólag szintetikus példaadat használható; új külső csomag nem szükséges.

## Tesztelhetőség
- A „Valamelyik felső sarokban megjelenik a kereső gomb” feltétel automatikusan ellenőrizhető a `test/keresek.test.js`-ben: a `GET /` HTML-válaszban szerepel a fejlécben elhelyezett kereső gomb elem, a `GET /styles.css` pedig tartalmazza a pozicionálását.
- Ha új ügyféllista/keresés API is készül, az `supertest` HTTP-tesztekkel és service-szintű egységtesztekkel ellenőrizhető.

## Kockázatok és kérdések
- **Hiányzó nézet:** A repóban nincs „Támogatói munkatér” és nincs „ügyfelek” menüpont; tisztázandó, hogy ezeket most kell-e szintetikus adattal létrehozni, vagy az igény másik alkalmazásba szólt (lásd `kerdes.json`).
- **Funkcionális elvárás:** Az elfogadási feltétel csak a kereső gomb megjelenését írja elő, nem részletezi, mire és hogyan keressen (pl. név, azonosító, azonnali szűrés vagy modal).
