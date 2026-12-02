const knex = require('knex');
const knexfile = require('../db/knexfile');

const env = process.env.NODE_ENV || 'development';
module.exports = knex(knexfile[env] || knexfile);