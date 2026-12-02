require('dotenv').config();

module.exports = {
    port: Number(process.env.PORT || 3000),
    siteName: process.env.SITE_NAME || 'Лабораторный проект',
    contactEmail: process.env.CONTACT_EMAIL || '',
    adminLogin: process.env.ADMIN_LOGIN || 'admin',
    submissionsEnabled: process.env.SUBMISSIONS_ENABLED !== 'false',
    sentryDsn: process.env.SENTRY_DSN || '',
    sendgridApiKey: process.env.SENDGRID_API_KEY || '',
};