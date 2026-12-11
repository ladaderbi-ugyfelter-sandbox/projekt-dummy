'use strict';
/**
 * Express alkalmazás-gyár.
 *
 * A createApp() csak összerakja az alkalmazást, de NEM indít szervert – így a tesztek
 * (supertest) közvetlenül, port nélkül is meg tudják hívni. A szervert a src/server.js indítja.
 *
 * Sorrend: JSON-törzs feldolgozás → statikus felület (public/) → /api útvonalak → 404 → hibakezelő.
 */
const path = require('node:path');
const express = require('express');
const keresekRouter = require('./routes/keresek');
const { AppHiba } = require('./errors');

function createApp() {
  const app = express();
  app.disable('x-powered-by');

  app.use(express.json({ limit: '100kb' }));
  app.use(express.static(path.join(__dirname, '..', 'public')));
  app.use('/api', keresekRouter);

  // Ismeretlen API-útvonal: JSON 404 (a felület útvonalait a statikus kiszolgáló kezeli).
  app.use('/api', (req, res) => {
    res.status(404).json({ hiba: 'Nincs ilyen végpont.' });
  });

  // Központi hibakezelő: minden hiba egységes { hiba: "..." } JSON-válasz lesz.
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err instanceof AppHiba) {
      return res.status(err.statusz).json({ hiba: err.message });
    }
    if (err && err.type === 'entity.parse.failed') {
      return res.status(400).json({ hiba: 'Érvénytelen JSON a kérés törzsében.' });
    }
    console.error(err);
    return res.status(500).json({ hiba: 'Váratlan szerverhiba.' });
  });

  return app;
}

module.exports = { createApp };
