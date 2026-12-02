const { create, findById } = require('../models/submission');

// Принять заявку от формы.
async function submit({ name, email, message }) {
    return create({ name, email, message });
}

// Получить заявку по id для админки. Пробрасывает отсутствие как null, не как 500.
async function getById(id) {
    const row = await findById(id);
    return row ?? null;
}

module.exports = { submit, getById };