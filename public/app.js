'use strict';
/**
 * Böngészőoldali logika (keretrendszer nélkül).
 * - Egyszerű hash-alapú navigáció: #udvozlo (kezdőképernyő, alapértelmezés) és #keresek.
 * - Az adatokat kizárólag a JSON API-ból olvassa: /api/health, /api/keresek.
 */
(function () {
  const CIMKEK = { beadva: 'Beadva', folyamatban: 'Folyamatban', lezarva: 'Lezárva' };
  const $ = (sel) => document.querySelector(sel);

  async function api(url, opciok = {}) {
    const valasz = await fetch(url, {
      ...opciok,
      headers: { 'Content-Type': 'application/json', ...(opciok.headers || {}) },
    });
    const adat = await valasz.json().catch(() => ({}));
    if (!valasz.ok) throw new Error(adat.hiba || `Hiba (${valasz.status})`);
    return adat;
  }

  // --- Navigáció ---------------------------------------------------------
  function nezetValtas() {
    const nev = location.hash === '#keresek' ? 'keresek' : 'udvozlo';
    document.querySelectorAll('section.nezet').forEach((s) => { s.hidden = s.dataset.nezet !== nev; });
    document.querySelectorAll('.menu a').forEach((a) => a.classList.toggle('aktiv', a.dataset.nezet === nev));
    if (nev === 'keresek') betoltLista();
    window.scrollTo(0, 0);
  }

  // --- Üdvözlő lap: élő állapotjelző ------------------------------------
  async function egeszsegEllenorzes() {
    const jelveny = $('#egeszseg');
    try {
      const h = await api('/api/health');
      jelveny.textContent = `● Rendszer működik · v${h.verzio}`;
      jelveny.className = 'jelveny jelveny-ok';
    } catch {
      jelveny.textContent = '● A szerver nem érhető el';
      jelveny.className = 'jelveny jelveny-hiba';
    }
  }

  // --- Kéréskezelő --------------------------------------------------------
  function tetelElem(k) {
    const li = document.createElement('li');
    li.className = 'tetel';
    li.dataset.allapot = k.allapot;

    const bal = document.createElement('div');
    const cim = document.createElement('h3');
    cim.textContent = `#${k.id} ${k.cim}`;
    const leiras = document.createElement('p');
    leiras.textContent = k.leiras || 'Nincs leírás.';
    bal.append(cim, leiras);

    const jobb = document.createElement('div');
    jobb.className = 'tetel-jobb';
    const allapot = document.createElement('span');
    allapot.className = `allapot allapot-${k.allapot}`;
    allapot.textContent = CIMKEK[k.allapot] || k.allapot;
    const gomb = document.createElement('button');
    gomb.className = 'gomb gomb-kis';
    gomb.type = 'button';
    gomb.textContent = 'Következő állapot';
    gomb.addEventListener('click', async () => {
      gomb.disabled = true;
      try {
        await api(`/api/keresek/${k.id}/allapot`, { method: 'PATCH', body: '{}' });
        await betoltLista();
      } catch (e) {
        alert(e.message);
        gomb.disabled = false;
      }
    });
    jobb.append(allapot, gomb);

    li.append(bal, jobb);
    return li;
  }

  async function betoltLista() {
    const lista = $('#lista');
    try {
      const keresek = await api('/api/keresek');
      lista.replaceChildren(...keresek.slice().reverse().map(tetelElem));
      $('#darab').textContent = `${keresek.length} db`;
    } catch (e) {
      lista.textContent = `Nem sikerült betölteni a kéréseket: ${e.message}`;
    }
  }

  async function ujKeres(esemeny) {
    esemeny.preventDefault();
    const urlap = esemeny.currentTarget;
    const uzenet = $('#urlap-uzenet');
    uzenet.textContent = '';
    try {
      await api('/api/keresek', {
        method: 'POST',
        body: JSON.stringify({ cim: urlap.cim.value, leiras: urlap.leiras.value }),
      });
      urlap.reset();
      await betoltLista();
    } catch (e) {
      uzenet.textContent = e.message;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    $('#uj-keres').addEventListener('submit', ujKeres);
    window.addEventListener('hashchange', nezetValtas);
    nezetValtas();
    egeszsegEllenorzes();
  });
})();
