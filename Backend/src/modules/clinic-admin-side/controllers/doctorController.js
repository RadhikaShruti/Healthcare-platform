// backend/src/modules/clinic-admin-side/controllers/doctorController.js
const pool = require('../../../config/db');

// GET /api/clinic-admin/doctors  — list all doctors for this clinic
exports.getDoctors = async (req, res) => {
  const clinicId = req.user.clinicId;
  if (!clinicId) return res.status(400).json({ error: 'Clinic not found for this admin.' });

  try {
    const result = await pool.query(
      `SELECT id, full_name, gender, phone, email, qualification,
              specialization, experience_years, consultation_fee,
              working_days, start_time, end_time, is_active, profile_photo_url
       FROM doctors WHERE clinic_id = $1 ORDER BY full_name`,
      [clinicId]
    );
    return res.json({ doctors: result.rows });
  } catch (err) {
    console.error('getDoctors error:', err);
    return res.status(500).json({ error: 'Server error.' });
  }
};

// POST /api/clinic-admin/doctors  — add a new doctor
exports.addDoctor = async (req, res) => {
  const clinicId = req.user.clinicId;
  if (!clinicId) return res.status(400).json({ error: 'Clinic not found for this admin.' });

  const {
    full_name, gender, date_of_birth, phone, email,
    qualification, specialization, experience_years,
    medical_registration_number, medical_council,
    working_days, start_time, end_time, slot_duration, break_time, consultation_fee,
    bio, languages_spoken, awards,
  } = req.body;

  if (!full_name || !phone || !email || !qualification || !specialization || !medical_registration_number)
    return res.status(400).json({ error: 'Required fields are missing.' });

  try {
    const exists = await pool.query(
      'SELECT id FROM doctors WHERE clinic_id = $1 AND email = $2',
      [clinicId, email]
    );
    if (exists.rows.length > 0)
      return res.status(409).json({ error: 'A doctor with this email already exists in your clinic.' });

    const result = await pool.query(
      `INSERT INTO doctors
        (clinic_id, full_name, gender, date_of_birth, phone, email,
         qualification, specialization, experience_years,
         medical_registration_number, medical_council,
         working_days, start_time, end_time, slot_duration, break_time, consultation_fee,
         bio, languages_spoken, awards)
       VALUES
        ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20)
       RETURNING id, full_name, specialization`,
      [
        clinicId, full_name, gender, date_of_birth || null, phone, email,
        qualification, specialization, experience_years || null,
        medical_registration_number, medical_council,
        working_days || [], start_time || null, end_time || null,
        slot_duration || 15, break_time, consultation_fee || null,
        bio, languages_spoken, awards,
      ]
    );
    return res.status(201).json({ doctor: result.rows[0], message: 'Doctor added successfully.' });
  } catch (err) {
    console.error('addDoctor error:', err);
    return res.status(500).json({ error: 'Server error.' });
  }
};

// PUT /api/clinic-admin/doctors/:id  — update doctor
exports.updateDoctor = async (req, res) => {
  const { id } = req.params;
  const clinicId = req.user.clinicId;

  const {
    full_name, gender, date_of_birth, phone, email,
    qualification, specialization, experience_years,
    medical_registration_number, medical_council,
    working_days, start_time, end_time, slot_duration, break_time, consultation_fee,
    bio, languages_spoken, awards,
  } = req.body;

  try {
    await pool.query(
      `UPDATE doctors SET
        full_name = $1, gender = $2, date_of_birth = $3, phone = $4, email = $5,
        qualification = $6, specialization = $7, experience_years = $8,
        medical_registration_number = $9, medical_council = $10,
        working_days = $11, start_time = $12, end_time = $13,
        slot_duration = $14, break_time = $15, consultation_fee = $16,
        bio = $17, languages_spoken = $18, awards = $19
       WHERE id = $20 AND clinic_id = $21`,
      [
        full_name, gender, date_of_birth || null, phone, email,
        qualification, specialization, experience_years || null,
        medical_registration_number, medical_council,
        working_days || [], start_time, end_time,
        slot_duration || 15, break_time, consultation_fee,
        bio, languages_spoken, awards,
        id, clinicId,
      ]
    );
    return res.json({ message: 'Doctor updated.' });
  } catch (err) {
    console.error('updateDoctor error:', err);
    return res.status(500).json({ error: 'Server error.' });
  }
};

// PATCH /api/clinic-admin/doctors/:id/status  — toggle active/inactive
exports.toggleDoctorStatus = async (req, res) => {
  const { id }   = req.params;
  const clinicId = req.user.clinicId;

  try {
    const result = await pool.query(
      `UPDATE doctors SET is_active = NOT is_active
       WHERE id = $1 AND clinic_id = $2
       RETURNING is_active, full_name`,
      [id, clinicId]
    );
    if (result.rows.length === 0)
      return res.status(404).json({ error: 'Doctor not found.' });

    const { is_active, full_name } = result.rows[0];
    return res.json({ is_active, message: `${full_name} is now ${is_active ? 'active' : 'inactive'}.` });
  } catch (err) {
    console.error('toggleDoctorStatus error:', err);
    return res.status(500).json({ error: 'Server error.' });
  }
};
