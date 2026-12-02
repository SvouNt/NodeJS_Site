const { submit, getById } = require('../services/submissionService');

// POST /api/submit — принять заявку. Тело: { name, email, message }.
async function submitForm(req, res) {
  const { name, email, message } = req.body ?? {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'missing fields' });
  }
  const row = await submit({ name, email, message });
  res.status(201).json({ id: row.id });
}

// GET /api/submissions/:id — одна заявка для админки.
async function getSubmission(req, res) {
  const row = await getById(Number(req.params.id));
  if (row === null) return res.status(404).json({ error: 'not found' });
  res.json(row);
}

module.exports = { submitForm, getSubmission };