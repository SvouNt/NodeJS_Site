const express = require('express');
const path = require('path');
const env = require('./config/env');
const db = require('./config/db');
const Sentry = require('./config/sentry');

const app = express();

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(Sentry.Handlers.requestHandler());

// Подключение страниц сайта
app.use(require('./routes'));

// Единый обработчик ошибок
app.use(Sentry.Handlers.errorHandler());
app.use((err, req, res, next) => {
  db('access_logs').insert({ action: 'error', ip: req.ip }).catch(() => {});
  res.status(500).json({ error: 'internal' });
});

module.exports = { app, db };