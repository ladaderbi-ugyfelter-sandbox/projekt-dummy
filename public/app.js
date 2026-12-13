'use strict';
/**
 * Böngészőoldali logika (keretrendszer nélkül).
 * - Egyetlen nézet: az Üdvözlő lap (#udvozlo).
 */
(function () {
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.menu a').forEach((a) => a.classList.add('aktiv'));
  });
})();
