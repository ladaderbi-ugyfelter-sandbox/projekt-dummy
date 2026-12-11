# Fejlesztés: I-02 – Oldal háttérszínének libafos zöldre váltása

## Összefoglaló
Az elfogadott igény (`igenyek/I-02.md`) és a felderítés (`lada/i3/felderites.md`) alapján a böngészős felület háttérszínét meghatározó `--hatter` CSS-változót `#f5f7fb`-ről a javasolt sárgászöld / olívazöld („libafos zöld”) `#9ea832` értékre módosítottam. A változtatást a `test/keresek.test.js` böngészős tesztjében rögzítettem, amely ellenőrzi a `--hatter` új értékét és a `body` háttérszabályát. A felderítés nyitott kérdéseire a legkisebb megoldást választottam: kizárólag a `--hatter` változott, a `.hero`, a `.gomb-kis` és a `--halvany` szabályai változatlanok maradtak.

## Módosított fájlok
- `public/styles.css` – a `:root` blokkban `--hatter: #9ea832` beállítása.
- `test/keresek.test.js` – a `GET /styles.css` teszt bővítése a `--hatter: #9ea832` érték és a `body { ... background: var(--hatter) ... }` szabály ellenőrzésével.

## Teszteredmény
tests 19 · pass 19 · fail 0
- Módosított teszt: `Böngészős felület > a stíluslap és a böngészős szkript kiszolgálva`
