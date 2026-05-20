import pool from '../db/index.js';

// GET all donations
export const getDonations = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM donations ORDER BY created_at DESC');
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST create donation
export const createDonation = async (req, res) => {
  const { donor_name, email, phone, amount, payment_method, message } = req.body;
  if (!donor_name || !email || !amount) {
    return res.status(400).json({ success: false, message: 'Nama, email, dan jumlah donasi wajib diisi.' });
  }
  try {
    const [result] = await pool.query(
      `INSERT INTO donations (donor_name, email, phone, amount, payment_method, message)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [donor_name, email, phone || null, amount, payment_method || 'transfer', message || null]
    );
    const [newDonation] = await pool.query('SELECT * FROM donations WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, data: newDonation[0], message: 'Terima kasih! Donasi Anda telah kami terima.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET donation stats
export const getDonationStats = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT 
        COUNT(*) as total_donatur,
        COALESCE(SUM(amount), 0) as total_terkumpul,
        COALESCE(AVG(amount), 0) as rata_rata
       FROM donations`
    );
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
