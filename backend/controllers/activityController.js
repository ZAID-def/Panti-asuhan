import pool from '../db/index.js';

// GET all activities
export const getActivities = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM activities ORDER BY activity_date DESC');
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST create activity
export const createActivity = async (req, res) => {
  const { title, description, activity_date, image_url, category } = req.body;
  if (!title || !description) {
    return res.status(400).json({ success: false, message: 'Judul dan deskripsi wajib diisi.' });
  }
  try {
    const dateToInsert = activity_date ? new Date(activity_date) : new Date();
    const [result] = await pool.query(
      `INSERT INTO activities (title, description, activity_date, image_url, category)
       VALUES (?, ?, ?, ?, ?)`,
      [title, description, dateToInsert, image_url || null, category || 'Umum']
    );
    const [newActivity] = await pool.query('SELECT * FROM activities WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, data: newActivity[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
