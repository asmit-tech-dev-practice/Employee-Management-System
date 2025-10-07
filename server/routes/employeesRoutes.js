const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.json({ message: 'List employees pending' }));
router.get('/:id', (req, res) => res.json({ message: 'Find employee pending', id: req.params.id }));
router.post('/', (req, res) => res.json({ message: 'Add employee pending', body: req.body }));
router.delete('/:id', (req, res) => res.json({ message: 'Delete employee pending', id: req.params.id }));

module.exports = router;