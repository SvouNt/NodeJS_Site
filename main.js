const { app, db } = require('./src/app');
const env = require('./src/config/env');

app.listen(env.port, () => console.log(`${env.siteName} listening on ${env.port}`));

process.on('SIGTERM', () => db.destroy().then(() => process.exit(0)));