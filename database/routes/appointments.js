// backend/routes/appointments.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all appointments
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM appointments ORDER BY appointment_id');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET appointment by id
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM appointments WHERE appointment_id = ?', [req.params.id]);
    res.json(rows[0] || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE appointment
router.post('/', async (req, res) => {
  try {
    const { patient_id, doctor_id, appointment_date, status } = req.body;
    const [result] = await db.query(
      'INSERT INTO appointments (patient_id, doctor_id, appointment_date, status) VALUES (?, ?, ?, ?)',
      [patient_id, doctor_id, appointment_date, status || 'Scheduled']
    );
    res.json({ success: true, insertId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE appointment
router.put('/:id', async (req, res) => {
  try {
    const { patient_id, doctor_id, appointment_date, status } = req.body;
    await db.query(
      'UPDATE appointments SET patient_id=?, doctor_id=?, appointment_date=?, status=? WHERE appointment_id = ?',
      [patient_id, doctor_id, appointment_date, status, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE appointment
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM appointments WHERE appointment_id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
