const { adminLogin } = require('../config/env');
const bcrypt = require('bcryptjs');

const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || '';

function requireAdmin(req, res, next) {
    const header = req.headers['x-admin-auth'] || '';
    const [login, password] = header.split(':');

    if (login !== adminLogin) return res.status(401).json({ error: 'bad login' });

    bcrypt.compare(password, ADMIN_PASSWORD_HASH)
        .then((ok) => ok ? next() : res.status(401).json({ error: 'bad password' }))
        .catch(() => res.status(500).json({ error: 'auth unavailable' }));
}

module.exports = { requireAdmin };