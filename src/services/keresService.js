'use strict';
/**
 * Szolgáltatás réteg (service) – üzleti szabályok és validáció.
 *
 * Felelősség: a bemenet ellenőrzése, az állapotszabályok, a store hívása.
 * Nem tud az Expressről (nincs benne req/res), ezért HTTP nélkül is egyszerűen tesztelhető.
 * Hibánál AppHiba-t dob a megfelelő HTTP-kóddal.
 */
const store = require('../store/keresStore');
const { AppHiba } = require('../errors');

/** Az állapotok sorrendje egyben a „következő állapot” sorrendje is. */
const ALLAPOTOK = Object.freeze(['beadva', 'folyamatban', 'lezarva']);

const ALLAPOT_CIMKEK = Object.freeze({
  beadva: 'Beadva',
  folyamatban: 'Folyamatban',
  lezarva: 'Lezárva',
});

const CIM_MAX = 120;
const LEIRAS_MAX = 1000;

/** Egy állapotkód magyar címkéje. @throws {RangeError} ismeretlen kódra */
function allapotCimke(kod) {
  if (!Object.prototype.hasOwnProperty.call(ALLAPOT_CIMKEK, kod)) {
    throw new RangeError(`Ismeretlen állapotkód: ${kod}`);
  }
  return ALLAPOT_CIMKEK[kod];
}

/** A körforgás szerinti következő állapot: beadva → folyamatban → lezarva → beadva. */
function kovetkezoAllapot(kod) {
  allapotCimke(kod);
  return ALLAPOTOK[(ALLAPOTOK.indexOf(kod) + 1) % ALLAPOTOK.length];
}

/** Üdvözlő szöveg; üres név esetén általános üdvözlés. */
function udvozles(nev) {
  const tiszta = typeof nev === 'string' ? nev.trim() : '';
  return tiszta ? `Üdvözöljük, ${tiszta}!` : 'Üdvözöljük az ügyféltérben!';
}

function azonosito(nyers) {
  const id = Number(nyers);
  if (!Number.isInteger(id) || id < 1) throw new AppHiba(400, 'Érvénytelen azonosító.');
  return id;
}

/** Kérések listája, opcionálisan állapot szerint szűrve. */
function listaz({ allapot } = {}) {
  if (allapot !== undefined && !ALLAPOTOK.includes(allapot)) {
    throw new AppHiba(400, `Ismeretlen állapot: ${allapot}`);
  }
  const lista = store.listaz();
  return allapot ? lista.filter((k) => k.allapot === allapot) : lista;
}

/** Egy kérés azonosító alapján. @throws {AppHiba} 404, ha nincs ilyen */
function lekeres(nyersId) {
  const k = store.keres(azonosito(nyersId));
  if (!k) throw new AppHiba(404, 'Nincs ilyen kérés.');
  return k;
}

/** Új kérés létrehozása validálás után; az új kérés mindig „beadva” állapotú. */
function letrehoz(bemenet) {
  const adat = bemenet && typeof bemenet === 'object' ? bemenet : {};
  const cim = typeof adat.cim === 'string' ? adat.cim.trim() : '';
  const leiras = typeof adat.leiras === 'string' ? adat.leiras.trim() : '';
  if (!cim) throw new AppHiba(400, 'A cím megadása kötelező.');
  if (cim.length > CIM_MAX) throw new AppHiba(400, `A cím legfeljebb ${CIM_MAX} karakter lehet.`);
  if (leiras.length > LEIRAS_MAX) throw new AppHiba(400, `A leírás legfeljebb ${LEIRAS_MAX} karakter lehet.`);
  return store.letrehoz({ cim, leiras, allapot: 'beadva' });
}

/**
 * Állapotváltás. Ha `allapot` meg van adva, arra vált; ha nincs, a körforgás szerinti következőre.
 */
function allapotValtas(nyersId, allapot) {
  const k = lekeres(nyersId);
  let uj;
  if (allapot === undefined) {
    uj = kovetkezoAllapot(k.allapot);
  } else if (ALLAPOTOK.includes(allapot)) {
    uj = allapot;
  } else {
    throw new AppHiba(400, `Ismeretlen állapot: ${allapot}`);
  }
  return store.frissit(k.id, { allapot: uj });
}

module.exports = {
  ALLAPOTOK,
  ALLAPOT_CIMKEK,
  allapotCimke,
  kovetkezoAllapot,
  udvozles,
  listaz,
  lekeres,
  letrehoz,
  allapotValtas,
};
