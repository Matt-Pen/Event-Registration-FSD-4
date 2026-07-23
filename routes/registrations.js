const express = require('express');
const router = express.Router();
const { registrations } = require('../data/registrationModel');

let nextId = 1;

// GET /api/registrations - fetch all registrations
router.get('/', (req, res) => {
  res.json(registrations);
});

// POST /api/registrations - create a new registration
router.post('/', (req, res) => {
  const record = {
    id: nextId++,
    registeredAt: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
    ...req.body
  };
  registrations.push(record);
  res.status(201).json(record);
});

// PUT /api/registrations/:id - update an existing registration
router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = registrations.findIndex(r => r.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Registration not found' });
  }
  registrations[index] = { ...registrations[index], ...req.body };
  res.json(registrations[index]);
});

// DELETE /api/registrations/:id - remove a registration
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = registrations.findIndex(r => r.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Registration not found' });
  }
  registrations.splice(index, 1);
  res.status(204).send();
});

module.exports = router;