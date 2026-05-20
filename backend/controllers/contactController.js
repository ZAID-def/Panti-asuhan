import pool from '../db/index.js';

// GET all contacts
export const getContacts = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM contacts ORDER BY created_at DESC');
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST create contact message
export const createContact = async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Nama, email, dan pesan wajib diisi.' });
  }
  try {
    const [result] = await pool.query(
      `INSERT INTO contacts (name, email, subject, message)
       VALUES (?, ?, ?, ?)`,
      [name, email, subject || 'Umum', message]
    );
    const [newContact] = await pool.query('SELECT * FROM contacts WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, data: newContact[0], message: 'Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
