const db = require('../config/db');

const TABLE = 'submissions';

// Создать заявку. Возвращает вставленную строку (вкл. id и created_at).
async function create({ name, email, message }) {
    const [row] = await db(TABLE).insert({ name, email, message }, ['*']);
    return row;
}

// Найти одну заявку по id. Возвращает undefined, если нет.
async function findById(id) {
    return db(TABLE).where({ id }).first();
}

module.exports = { TABLE, create, findById };