// backend/src/modules/patient-side/controllers/patientAuthController.js
const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');
const pool   = require('../../../config/db');

const JWT_SECRET  = process.env.JWT_SECRET  || 'carely_secret_change_in_prod';
const JWT_EXPIRES = process.env.JWT_EXPIRES || '7d';

// ─── SIGNUP ───────────────────────────────────────────────────────────────────
exports.signup = async (req, res) => {
  const { full_name, email, phone, password } = req.body;

  if (!full_name || !email || !phone || !password)
    return res.status(400).json({ error: 'All fields are required.' });

  if (password.length < 8)
    return res.status(400).json({ error: 'Password must be at least 8 characters.' });

  try {
    // Duplicate email check
    const exists = await pool.query(
      'SELECT id FROM patients WHERE email = $1', [email]
    );
    if (exists.rows.length > 0)
      return res.status(409).json({ error: 'An account with this email already exists.' });

    // Duplicate phone check
    const phoneExists = await pool.query(
      'SELECT id FROM patients WHERE phone = $1', [phone]
    );
    if (phoneExists.rows.length > 0)
      return res.status(409).json({ error: 'An account with this phone number already exists.' });

    const password_hash = await bcrypt.hash(password, 12);

    const result = await pool.query(
      `INSERT INTO patients (full_name, email, phone, password_hash)
       VALUES ($1, $2, $3, $4)
       RETURNING id, full_name, email, phone, created_at`,
      [full_name, email, phone, password_hash]
    );

    const patient = result.rows[0];
    const token   = jwt.sign(
      { patientId: patient.id, role: 'patient' },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES }
    );

    return res.status(201).json({
      token,
      patientId: patient.id,
      patient: {
        id:         patient.id,
        full_name:  patient.full_name,
        email:      patient.email,
        phone:      patient.phone,
      },
      message: 'Account created successfully.',
    });

  } catch (err) {
    console.error('patient signup error:', err);
    return res.status(500).json({ error: 'Server error during signup.' });
  }
};

// ─── LOGIN ────────────────────────────────────────────────────────────────────
exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ error: 'Email and password are required.' });

  try {
    const result = await pool.query(
      `SELECT id, full_name, email, phone, password_hash, is_active
       FROM patients WHERE email = $1`,
      [email]
    );

    if (result.rows.length === 0)
      return res.status(401).json({ error: 'Invalid email or password.' });

    const patient = result.rows[0];

    if (!patient.is_active)
      return res.status(403).json({ error: 'Your account has been deactivated. Please contact support.' });

    const match = await bcrypt.compare(password, patient.password_hash);
    if (!match)
      return res.status(401).json({ error: 'Invalid email or password.' });

    // Update last login timestamp
    await pool.query(
      'UPDATE patients SET last_login_at = NOW() WHERE id = $1',
      [patient.id]
    );

    const token = jwt.sign(
      { patientId: patient.id, role: 'patient' },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES }
    );

    return res.json({
      token,
      patient: {
        id:        patient.id,
        full_name: patient.full_name,
        email:     patient.email,
        phone:     patient.phone,
      },
      message: 'Login successful.',
    });

  } catch (err) {
    console.error('patient login error:', err);
    return res.status(500).json({ error: 'Server error during login.' });
  }
};
