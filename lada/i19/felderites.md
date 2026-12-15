Besorolás: bizonytalan
Méret: közepes
# Felderítés: I-13 – Támogatói munkatér / ügyfelek keresés

## Változás a megjegyzés alapján
A jóváhagyó megjegyzése szerint közös (globális) kereső helyett a menüponton belüli kereső szükséges, hogy sok adatnál is jól működjön. A megközelítést ennek megfelelően az „Ügyfelek” nézeten belüli keresőre módosítottam, de mivel ez a menüpont jelenleg nem létezik a repóban, tisztázó kérdést tettem fel (`kerdes.json`).

## Összefoglaló
Az igény a „Támogatói munkatér” „Ügyfelek” menüpontjába kér keresőt (az elfogadási feltétel szerint valamelyik felső sarokban megjelenő kereső gombbal), a jóváhagyói megjegyzés alapján kifejezetten a menüponton belülre. A repó jelenlegi felületén (`public/index.html`, `public/app.js`) azonban csak az „Üdvözlő lap” létezik; „Támogatói munkatér”, „Ügyfelek” menüpont és ügyfél-adattár/API nincs. Ha ebben a repóban kell megvalósítani, a munka közepes méretű, mert a szintetikus ügyféllistát és a nézetet is létre kell hozni.

## Érintett fájlok
- `public/index.html` – új „Ügyfelek” menüpont/nézet és a nézet felső sarkában megjelenő kereső gomb/mező
- `public/app.js` – nézetváltás és a menüponton belüli keresés/szűrés logikája
- `public/styles.css` – a nézeten belüli kereső gomb és lista stílusai
- `src/routes/keresek.js` – opcionális szintetikus ügyfél-végpont, ha a keresés szerveroldali szűrést kap
- `src/services/keresService.js` – opcionális keresési/szűrési üzleti logika
- `src/store/keresStore.js` – opcionális szintetikus ügyféladatok tárolása
- `test/keresek.test.js` – a felső sarokban lévő kereső gomb és a nézeten belüli keresés automatikus tesztjei

## Javasolt megközelítés
- Előzetes döntés szükséges arról, hogy a hiányzó „Támogatói munkatér / Ügyfelek” nézetet szintetikus adatokkal együtt ebben a repóban hozzuk-e létre.
- Megvalósítás esetén nem globális fejléc-kereső készül, hanem az „Ügyfelek” nézet felső sarkába kerül egy kereső gomb (és a hozzá tartozó szűrőmező), amely kizárólag az adott menüpont szintetikus listájában keres.
- Nagyobb adathalmazhoz szerveroldali szűrés (`?q=...` paraméterrel) javasolt a rétegszabályok (`public → routes → services → store`) betartásával.

## Tesztelhetőség
- A `test/keresek.test.js` böngészős felület tesztcsoportjában ellenőrizhető, hogy az „Ügyfelek” nézet felső sarkában megjelenik a kereső gomb.
- API- és service-tesztekkel ellenőrizhető a szintetikus ügyfelek közötti keresés és üres találati lista kezelése.

## Kockázatok és kérdések
- **Hiányzó nézet és adatmodell:** A repóban jelenleg nincs „Támogatói munkatér” és „Ügyfelek” menüpont. Kérdés (`kerdes.json`), hogy hozzuk-e létre szintetikus adatokkal ebben a repóban, vagy az igény másik rendszerre vonatkozik.
- **Adatvédelem:** Megvalósítás esetén kizárólag szintetikus ügyféladatok használhatók.
