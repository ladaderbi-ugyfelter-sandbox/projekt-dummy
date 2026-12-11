'use strict';
/**
 * Adattár réteg (store) – memóriában tárolt kérések.
 *
 * Felelősség: CSAK az adatok tárolása és visszaadása. Nincs benne üzleti szabály,
 * validáció vagy HTTP-tudás. Ha később adatbázis kerül mögé, csak ezt a fájlt kell cserélni,
 * a függvények aláírása (listaz, keres, letrehoz, frissit, reset) maradjon változatlan.
 *
 * Minden visszaadott objektum másolat, így a hívó nem tudja véletlenül módosítani a tárolt adatot.
 */

/** Szintetikus kezdőadatok (valódi ügyféladat soha nem kerülhet ide). */
const KEZDO_KERESEK = Object.freeze([
  { cim: 'Számla másolatának kérése', leiras: 'A novemberi számla PDF-változatát kérem.', allapot: 'beadva' },
  { cim: 'Kézbesítési cím módosítása', leiras: 'Új kézbesítési cím a következő rendeléstől.', allapot: 'folyamatban' },
  { cim: 'Jelszó-visszaállítás', leiras: 'Nem érkezett meg a visszaállító levél.', allapot: 'lezarva' },
]);

let keresek = [];
let kovetkezoId = 1;

const masol = (k) => ({ ...k });

/** Visszaállítja a kezdőállapotot (tesztekhez és újraindításhoz). */
function reset() {
  keresek = [];
  kovetkezoId = 1;
  const alapIdo = Date.UTC(2026, 11, 1, 9, 0, 0);
  KEZDO_KERESEK.forEach((k, i) => {
    keresek.push({ id: kovetkezoId++, ...k, letrehozva: new Date(alapIdo + i * 3600_000).toISOString() });
  });
}

/** @returns {object[]} az összes kérés, azonosító szerint növekvő sorrendben */
function listaz() {
  return keresek.map(masol);
}

/** @param {number} id @returns {object|undefined} */
function keres(id) {
  const k = keresek.find((x) => x.id === id);
  return k ? masol(k) : undefined;
}

/** Új kérés mentése; az azonosítót és a létrehozás idejét a tár adja. */
function letrehoz(adat) {
  const uj = { id: kovetkezoId++, ...adat, letrehozva: new Date().toISOString() };
  keresek.push(uj);
  return masol(uj);
}

/** Meglévő kérés mezőinek frissítése. @returns {object|undefined} a frissített kérés */
function frissit(id, valtozas) {
  const k = keresek.find((x) => x.id === id);
  if (!k) return undefined;
  Object.assign(k, valtozas);
  return masol(k);
}

reset();

module.exports = { listaz, keres, letrehoz, frissit, reset, KEZDO_KERESEK };
