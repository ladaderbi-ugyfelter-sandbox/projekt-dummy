'use strict';
/**
 * Böngészőoldali logika (keretrendszer nélkül).
 * - Egyetlen nézet: az Üdvözlő lap (#udvozlo).
 * - Az élő állapotjelző a JSON API-ból olvas: /api/health.
 */
(function () {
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

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.menu a').forEach((a) => a.classList.add('aktiv'));
    egeszsegEllenorzes();
  });
})();
