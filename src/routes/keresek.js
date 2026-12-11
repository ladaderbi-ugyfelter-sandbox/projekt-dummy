'use strict';
/**
 * Útvonal réteg (route) – HTTP ↔ szolgáltatás fordítás.
 *
 * Felelősség: a kérésből kiolvasni a paramétereket, meghívni a szolgáltatást, és JSON-ban válaszolni.
 * Üzleti szabály NEM kerül ide. A hibákat az Express 5 automatikusan a központi hibakezelőhöz
 * továbbítja (src/app.js), ezért itt nincs try/catch.
 *
 * Végpontok (a /api alá csatolva):
 *   GET   /api/health                  – életjel
 *   GET   /api/keresek[?allapot=...]   – lista, opcionális állapotszűréssel
 *   GET   /api/keresek/:id             – egy kérés
 *   POST  /api/keresek                 – új kérés { cim, leiras? }
 *   PATCH /api/keresek/:id/allapot     – állapotváltás { allapot? } (üres törzs = következő állapot)
 */
const express = require('express');
const keresService = require('../services/keresService');
const { version } = require('../../package.json');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ allapot: 'ok', szolgaltatas: 'projekt-dummy', verzio: version, ido: new Date().toISOString() });
});

router.get('/keresek', (req, res) => {
  res.json(keresService.listaz({ allapot: req.query.allapot }));
});

router.get('/keresek/:id', (req, res) => {
  res.json(keresService.lekeres(req.params.id));
});

router.post('/keresek', (req, res) => {
  res.status(201).json(keresService.letrehoz(req.body));
});

router.patch('/keresek/:id/allapot', (req, res) => {
  const allapot = req.body ? req.body.allapot : undefined;
  res.json(keresService.allapotValtas(req.params.id, allapot));
});

module.exports = router;
