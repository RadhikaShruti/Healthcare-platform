// backend/src/modules/clinic-admin-side/controllers/clinicAuthController.js
const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');
const pool   = require('../../../config/db');

const JWT_SECRET  = process.env.JWT_SECRET  || 'carely_secret_change_in_prod';
const JWT_EXPIRES = process.env.JWT_EXPIRES || '7d';

// ─── STEP 0 — Create Admin Account ───────────────────────────────────────────
// Called from AdminSignup.jsx → POST /api/clinic-admin/create-account
exports.createAccount = async (req, res) => {
  const { full_name, phone, email, password } = req.body;

  if (!full_name || !phone || !email || !password)
    return res.status(400).json({ error: 'All fields are required.' });

  if (password.length < 8)
    return res.status(400).json({ error: 'Password must be at least 8 characters.' });

  try {
    const exists = await pool.query(
      'SELECT id FROM clinic_admins WHERE email = $1', [email]
    );
    if (exists.rows.length > 0)
      return res.status(409).json({ error: 'An account with this email already exists.' });

    const password_hash = await bcrypt.hash(password, 12);

    const result = await pool.query(
      `INSERT INTO clinic_admins (full_name, email, phone, password_hash)
       VALUES ($1, $2, $3, $4) RETURNING id, full_name, email, phone`,
      [full_name, email, phone, password_hash]
    );

    const admin = result.rows[0];
    const token = jwt.sign(
      { adminId: admin.id, role: 'clinic_admin' },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES }
    );

    return res.status(201).json({
      token,
      adminId: admin.id,
      admin: {
        id:        admin.id,
        full_name: admin.full_name,
        email:     admin.email,
        phone:     admin.phone,
      },
      message: 'Admin account created successfully.',
    });

  } catch (err) {
    console.error('createAccount error:', err);
    return res.status(500).json({ error: 'Server error during account creation.' });
  }
};

// ─── STEPS 1–3 — Register Clinic ─────────────────────────────────────────────
// Called from SignupWizard.jsx when leaving step 3
// JWT must be sent in Authorization header (set after createAccount)
exports.registerInitial = async (req, res) => {
  const adminId = req.user.adminId;

  const {
    clinic_name, clinic_type, specialties, description, year_established,
    address_line1, address_line2, city, state, pincode, maps_link, latitude, longitude,
    phone_primary, phone_alternate, clinic_email, website,
  } = req.body;

  if (!clinic_name || !clinic_type || !phone_primary || !clinic_email)
    return res.status(400).json({ error: 'Clinic name, type, phone and email are required.' });

  try {
    // Check if clinic already exists for this admin (resume support)
    const existing = await pool.query(
      // 'SELECT id FROM clinics WHERE admin_id = $1', [adminId
        `SELECT c.id
        FROM clinics c
        JOIN clinic_admin_map cam ON cam.clinic_id = c.id
        WHERE cam.admin_id = $1`,
        [adminId]
    );

    let clinicId;

    if (existing.rows.length > 0) {
      clinicId = existing.rows[0].id;
      await pool.query(
        `UPDATE clinics SET
          name               = $1,  clinic_type        = $2,
          specialties        = $3,  description        = $4,
          year_established   = $5,  address_line1      = $6,
          address_line2      = $7,  city               = $8,
          state              = $9,  pincode            = $10,
          maps_link          = $11, latitude           = $12,
          longitude          = $13, phone_primary      = $14,
          phone_alternate    = $15, email              = $16,
          website            = $17,
          registration_step  = GREATEST(registration_step, 3)
         WHERE id = $18`,
        [
          clinic_name, clinic_type, specialties || [], description, year_established,
          address_line1, address_line2, city, state, pincode,
          maps_link, latitude, longitude,
          phone_primary, phone_alternate, clinic_email, website,
          clinicId,
        ]
      );
    } else {
      const result = await pool.query(
        `INSERT INTO clinics
          (name, clinic_type, specialties, description, year_established,
           address_line1, address_line2, city, state, pincode, maps_link,
           latitude, longitude, phone_primary, phone_alternate,
           email, website, registration_step)
         VALUES
          ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17, 3)
         RETURNING id`,
        [
          clinic_name, clinic_type, specialties || [], description, year_established,
          address_line1, address_line2, city, state, pincode, maps_link,
          latitude, longitude, phone_primary, phone_alternate,
          clinic_email, website,
        ]
      );
      clinicId = result.rows[0].id;








      // 🔥 LINK admin to clinic
      await pool.query(
        `INSERT INTO clinic_admin_map (clinic_id, admin_id)
        VALUES ($1, $2)`,
        [clinicId, adminId]
      );
    }

    return res.status(200).json({ clinicId, message: 'Clinic basic details saved.' });

  } catch (err) {
    console.error('registerInitial error:', err);
    return res.status(500).json({ error: 'Server error during clinic registration.' });
  }
};

// ─── STEP 4 — Legal & Verification ───────────────────────────────────────────
exports.saveLegal = async (req, res) => {
  const { clinicId } = req.params;
  const { registration_number, registration_authority, gst_number } = req.body;
  const certificate_url = req.file
    ? `/uploads/certificates/${req.file.filename}` : null;

  if (!registration_number || !registration_authority)
    return res.status(400).json({ error: 'Registration number and authority are required.' });

  try {
    await pool.query(
      `UPDATE clinics SET
        registration_number    = $1,
        registration_authority = $2,
        gst_number             = $3,
        certificate_url        = COALESCE($4, certificate_url),
        registration_step      = GREATEST(registration_step, 4)
       WHERE id = $5`,
      [registration_number, registration_authority, gst_number, certificate_url, clinicId]
    );
    return res.json({ message: 'Legal details saved.' });
  } catch (err) {
    console.error('saveLegal error:', err);
    return res.status(500).json({ error: 'Server error.' });
  }
};

// ─── STEP 5 — Services & Hours ────────────────────────────────────────────────
exports.saveServices = async (req, res) => {
  const { clinicId } = req.params;
  const {
    consultation_modes, working_days, opening_time,
    closing_time, emergency_available, payment_modes,
  } = req.body;

  try {
    await pool.query(
      `UPDATE clinics SET
        consultation_modes  = $1,
        working_days        = $2,
        opening_time        = $3,
        closing_time        = $4,
        emergency_available = $5,
        payment_modes       = $6,
        registration_step   = GREATEST(registration_step, 5)
       WHERE id = $7`,
      [
        consultation_modes || [], working_days || [],
        opening_time, closing_time,
        emergency_available, payment_modes || [],
        clinicId,
      ]
    );
    return res.json({ message: 'Services and hours saved.' });
  } catch (err) {
    console.error('saveServices error:', err);
    return res.status(500).json({ error: 'Server error.' });
  }
};

// ─── STEP 6 — Media Upload ────────────────────────────────────────────────────
exports.saveMedia = async (req, res) => {
  const { clinicId } = req.params;

  const logo_url = req.files?.logo?.[0]
    ? `/uploads/logos/${req.files.logo[0].filename}` : null;

  const image_urls = req.files?.clinic_images
    ? req.files.clinic_images.map(f => `/uploads/clinic_images/${f.filename}`)
    : [];

  try {
    await pool.query(
      `UPDATE clinics SET
        logo_url          = COALESCE($1, logo_url),
        image_urls        = CASE
                              WHEN array_length($2::text[], 1) > 0
                              THEN image_urls || $2::text[]
                              ELSE image_urls
                            END,
        registration_step = GREATEST(registration_step, 6),
        status            = 'pending_review'
       WHERE id = $3`,
      [logo_url, image_urls, clinicId]
    );
    return res.json({ message: 'Media uploaded. Clinic submitted for review.' });
  } catch (err) {
    console.error('saveMedia error:', err);
    return res.status(500).json({ error: 'Server error.' });
  }
};

// ─── LOGIN ────────────────────────────────────────────────────────────────────
exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ error: 'Email and password are required.' });

  try {
    const result = await pool.query(
      'SELECT * FROM clinic_admins WHERE email = $1', [email]
    );

    if (result.rows.length === 0)
      return res.status(401).json({ error: 'Invalid email or password.' });

    const admin = result.rows[0];
    const match = await bcrypt.compare(password, admin.password_hash);

    if (!match)
      return res.status(401).json({ error: 'Invalid email or password.' });

    const clinicResult = await pool.query(
      'SELECT id, status, registration_step FROM clinics WHERE admin_id = $1',
      [admin.id]
    );
    const clinic = clinicResult.rows[0] || null;

    const token = jwt.sign(
      { adminId: admin.id, role: 'clinic_admin' },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES }
    );

    return res.json({
      token,
      admin: {
        id:        admin.id,
        full_name: admin.full_name,
        email:     admin.email,
        phone:     admin.phone,
      },
      clinic,
      message: 'Login successful.',
    });

  } catch (err) {
    console.error('login error:', err);
    return res.status(500).json({ error: 'Server error during login.' });
  }
};