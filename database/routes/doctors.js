// backend/routes/doctors.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all doctors
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM doctors ORDER BY doctor_id');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET doctor by id
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM doctors WHERE doctor_id = ?', [req.params.id]);
    res.json(rows[0] || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE doctor
router.post('/', async (req, res) => {
  try {
    const { name, specialization, phone, experience } = req.body;
    const [result] = await db.query(
      'INSERT INTO doctors (name, specialization, phone, experience) VALUES (?, ?, ?, ?)',
      [name, specialization, phone, experience]
    );
    res.json({ success: true, insertId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE doctor
router.put('/:id', async (req, res) => {
  try {
    const { name, specialization, phone, experience } = req.body;
    await db.query(
      'UPDATE doctors SET name=?, specialization=?, phone=?, experience=? WHERE doctor_id = ?',
      [name, specialization, phone, experience, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE doctor
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM doctors WHERE doctor_id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
