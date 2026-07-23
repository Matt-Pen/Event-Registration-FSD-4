const express = require('express');
const router = express.Router();
const Registration = require('../data/registrationModel');

// GET /api/registrations - fetch all registrations
router.get('/', async (req, res) => {
  try {
    const registrations = await Registration.find();
    res.json(registrations);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch registrations' });
  }
});

// POST /api/registrations - create a new registration
router.post('/', async (req, res) => {
  try {
    const record = new Registration({
      ...req.body,
      registeredAt: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
    });
    await record.save();
    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create registration' });
  }
});

// PUT /api/registrations/:id - update an existing registration
router.put('/:id', async (req, res) => {
  try {
    const updated = await Registration.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ error: 'Registration not found' });
    }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update registration' });
  }
});

// DELETE /api/registrations/:id - remove a registration
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Registration.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Registration not found' });
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete registration' });
  }
});

module.exports = router;