'use strict';
/**
 * Belépési pont: elindítja a webszervert (npm start).
 * Port: a PORT környezeti változó, alapértelmezés 3000.
 */
const { createApp } = require('./app');

const port = Number(process.env.PORT) || 3000;

createApp().listen(port, () => {
  console.log(`Ládaderbi – Ügyféltér projekt: http://localhost:${port}`);
});
