const express = require('express');
const router = express.Router();

// Тут должна быть публичная часть

router.use((req, res) => res.status(404).json({ error: 'not found' }));

module.exports = router;