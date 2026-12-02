const Sentry = require('@sentry/node');
const { sentryDsn } = require('./env');

if (sentryDsn) Sentry.init({ dsn: sentryDsn, tracesSampleRate: 0 });

module.exports = Sentry;