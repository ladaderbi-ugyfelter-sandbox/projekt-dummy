'use strict';
/**
 * Alkalmazás-szintű hiba HTTP-állapotkóddal.
 * A szolgáltatás réteg ezt dobja; a központi hibakezelő (src/app.js) alakítja JSON-válasszá.
 */
class AppHiba extends Error {
  /**
   * @param {number} statusz - HTTP-állapotkód (pl. 400, 404)
   * @param {string} uzenet - magyar, a felhasználónak megjeleníthető hibaüzenet
   */
  constructor(statusz, uzenet) {
    super(uzenet);
    this.name = 'AppHiba';
    this.statusz = statusz;
  }
}

module.exports = { AppHiba };
