'use strict';
/**
 * Tesztek: node:test + supertest a createApp() ellen (szerver és port nélkül).
 * Minden teszt előtt visszaállítjuk a memóriabeli tárat, így a tesztek függetlenek egymástól.
 */
const { test, describe, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

const { createApp } = require('../src/app');
const store = require('../src/store/keresStore');
const keresService = require('../src/services/keresService');

const app = createApp();
beforeEach(() => store.reset());

describe('keresService – tiszta logika', () => {
  test('udvozles: névvel és név nélkül', () => {
    assert.equal(keresService.udvozles('Teszt Ügyfél'), 'Üdvözöljük, Teszt Ügyfél!');
    assert.equal(keresService.udvozles('   '), 'Üdvözöljük az ügyféltérben!');
    assert.equal(keresService.udvozles(undefined), 'Üdvözöljük az ügyféltérben!');
  });

  test('allapotCimke: ismert kódok és ismeretlen kód', () => {
    assert.equal(keresService.allapotCimke('beadva'), 'Beadva');
    assert.equal(keresService.allapotCimke('folyamatban'), 'Folyamatban');
    assert.equal(keresService.allapotCimke('lezarva'), 'Lezárva');
    assert.throws(() => keresService.allapotCimke('torolve'), RangeError);
  });

  test('kovetkezoAllapot: körforgás', () => {
    assert.equal(keresService.kovetkezoAllapot('beadva'), 'folyamatban');
    assert.equal(keresService.kovetkezoAllapot('folyamatban'), 'lezarva');
    assert.equal(keresService.kovetkezoAllapot('lezarva'), 'beadva');
  });

  test('letrehoz: levágja a szóközöket, mindig "beadva" állapotú', () => {
    const k = keresService.letrehoz({ cim: '  Új kérés  ', leiras: ' x ', allapot: 'lezarva' });
    assert.equal(k.cim, 'Új kérés');
    assert.equal(k.leiras, 'x');
    assert.equal(k.allapot, 'beadva');
  });

  test('letrehoz: üres vagy túl hosszú cím hibát dob', () => {
    assert.throws(() => keresService.letrehoz({ cim: '  ' }), { statusz: 400 });
    assert.throws(() => keresService.letrehoz({ cim: 'a'.repeat(121) }), { statusz: 400 });
    assert.throws(() => keresService.letrehoz(null), { statusz: 400 });
  });

  test('store: a visszaadott objektum másolat', () => {
    const k = store.keres(1);
    k.cim = 'módosítva';
    assert.notEqual(store.keres(1).cim, 'módosítva');
  });
});

describe('HTTP API', () => {
  test('GET /api/health → 200, ok', async () => {
    const res = await request(app).get('/api/health').expect(200).expect('Content-Type', /json/);
    assert.equal(res.body.allapot, 'ok');
    assert.equal(res.body.szolgaltatas, 'projekt-dummy');
  });

  test('GET /api/keresek → a kezdőadatok', async () => {
    const res = await request(app).get('/api/keresek').expect(200);
    assert.equal(res.body.length, store.KEZDO_KERESEK.length);
    assert.deepEqual(res.body.map((k) => k.id), [1, 2, 3]);
  });

  test('GET /api/keresek?allapot=lezarva → szűrt lista', async () => {
    const res = await request(app).get('/api/keresek?allapot=lezarva').expect(200);
    assert.ok(res.body.length >= 1);
    assert.ok(res.body.every((k) => k.allapot === 'lezarva'));
  });

  test('GET /api/keresek?allapot=ismeretlen → 400', async () => {
    const res = await request(app).get('/api/keresek?allapot=ismeretlen').expect(400);
    assert.match(res.body.hiba, /Ismeretlen állapot/);
  });

  test('GET /api/keresek/:id → 200, illetve 404 és 400', async () => {
    const res = await request(app).get('/api/keresek/1').expect(200);
    assert.equal(res.body.id, 1);
    await request(app).get('/api/keresek/999').expect(404);
    await request(app).get('/api/keresek/abc').expect(400);
  });

  test('POST /api/keresek → 201, és megjelenik a listában', async () => {
    const res = await request(app)
      .post('/api/keresek')
      .send({ cim: 'Szerződés másolata', leiras: 'Szintetikus tesztkérés.' })
      .expect(201);
    assert.equal(res.body.id, 4);
    assert.equal(res.body.allapot, 'beadva');
    assert.ok(!Number.isNaN(Date.parse(res.body.letrehozva)));
    const lista = await request(app).get('/api/keresek').expect(200);
    assert.equal(lista.body.length, 4);
  });

  test('POST /api/keresek cím nélkül → 400 magyar hibaüzenettel', async () => {
    const res = await request(app).post('/api/keresek').send({ leiras: 'x' }).expect(400);
    assert.equal(res.body.hiba, 'A cím megadása kötelező.');
  });

  test('POST /api/keresek hibás JSON-nal → 400', async () => {
    const res = await request(app)
      .post('/api/keresek')
      .set('Content-Type', 'application/json')
      .send('{"cim":')
      .expect(400);
    assert.match(res.body.hiba, /JSON/);
  });

  test('PATCH /api/keresek/:id/allapot üres törzzsel → következő állapot', async () => {
    const res = await request(app).patch('/api/keresek/1/allapot').send({}).expect(200);
    assert.equal(res.body.allapot, 'folyamatban');
  });

  test('PATCH /api/keresek/:id/allapot megadott állapotra, és hibás állapotra 400', async () => {
    const res = await request(app).patch('/api/keresek/1/allapot').send({ allapot: 'lezarva' }).expect(200);
    assert.equal(res.body.allapot, 'lezarva');
    await request(app).patch('/api/keresek/1/allapot').send({ allapot: 'torolve' }).expect(400);
    await request(app).patch('/api/keresek/999/allapot').send({}).expect(404);
  });

  test('ismeretlen API-végpont → JSON 404', async () => {
    const res = await request(app).get('/api/nincs-ilyen').expect(404);
    assert.equal(res.body.hiba, 'Nincs ilyen végpont.');
  });
});

describe('Böngészős felület', () => {
  test('GET / → az Üdvözlő lap a kezdőképernyő', async () => {
    const res = await request(app).get('/').expect(200).expect('Content-Type', /html/);
    assert.match(res.text, /<html lang="hu">/);
    assert.match(res.text, /id="udvozlo-lap"/);
    assert.match(res.text, /Üdvözöljük a Ládaderbi – Ügyféltér projektben!/);
    assert.match(res.text, /<nav class="menu"[^>]*>\s*<a href="#udvozlo"[^>]*>Üdvözlő lap<\/a>\s*<\/nav>/);
    // Csak az Üdvözlő lap látszik: nincs Kéréskezelő menüpont, gomb vagy nézet.
    assert.doesNotMatch(res.text, /Kéréskezelő/);
    assert.doesNotMatch(res.text, /href="#keresek"/);
    assert.doesNotMatch(res.text, /id="keresek-lap"/);
    assert.doesNotMatch(res.text, /id="udvozlo-lap"[^>]*hidden/);
  });

  test('a stíluslap és a böngészős szkript kiszolgálva', async () => {
    await request(app).get('/styles.css').expect(200).expect('Content-Type', /css/);
    const js = await request(app).get('/app.js').expect(200).expect('Content-Type', /javascript/);
    assert.match(js.text, /\/api\/health/);
    assert.doesNotMatch(js.text, /\/api\/keresek/);
  });

  test('GET /styles.css → zöld az oldal háttere', async () => {
    const css = await request(app).get('/styles.css').expect(200).expect('Content-Type', /css/);
    assert.match(css.text, /--hatter:\s*#16a34a\b/i);
    assert.match(css.text, /body\s*\{[^}]*background:\s*var\(--hatter\)/);
  });

  test('GET / → napocska emoji megjelenik az Üdvözlő lap szövegében', async () => {
    const res = await request(app).get('/').expect(200).expect('Content-Type', /html/);
    assert.match(res.text, /☀️/);
  });
});
