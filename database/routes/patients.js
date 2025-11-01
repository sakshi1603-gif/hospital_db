// backend/routes/patients.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all patients
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM patients ORDER BY patient_id');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET patient by id
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM patients WHERE patient_id = ?', [req.params.id]);
    res.json(rows[0] || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE patient
router.post('/', async (req, res) => {
  try {
    const { name, age, gender, address, phone, disease, admit_date, discharge_date, doctor_id, room_id } = req.body;
    const [result] = await db.query(
      `INSERT INTO patients
       (name, age, gender, address, phone, disease, admit_date, discharge_date, doctor_id, room_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, age, gender, address, phone, disease, admit_date || null, discharge_date || null, doctor_id || null, room_id || null]
    );
    res.json({ success: true, insertId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE patient
router.put('/:id', async (req, res) => {
  try {
    const { name, age, gender, address, phone, disease, admit_date, discharge_date, doctor_id, room_id } = req.body;
    await db.query(
      `UPDATE patients SET name=?, age=?, gender=?, address=?, phone=?, disease=?, admit_date=?, discharge_date=?, doctor_id=?, room_id=?
       WHERE patient_id = ?`,
      [name, age, gender, address, phone, disease, admit_date || null, discharge_date || null, doctor_id || null, room_id || null, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE patient
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM patients WHERE patient_id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
