const sgMail = require('@sendgrid/mail');
const { sendgridApiKey, contactEmail } = require('./env');

sgMail.setApiKey(sendgridApiKey || 'NO_KEY');

module.exports = { sgMail, defaultFrom: contactEmail };