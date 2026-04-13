// backend/src/App.js
const express  = require('express');
const cors     = require('cors');
const path     = require('path');

const app = express();

// ── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Static — uploaded files ──────────────────────────────────────────────────
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// ── Routes ───────────────────────────────────────────────────────────────────
const clinicAuthRoutes = require('../src/modules/clinic-admin-side/routes/clinicAuth');//corrected route
app.use('/api/clinic-admin', clinicAuthRoutes);

// ── Future actors — add here as you build them ───────────────────────────────
// const doctorRoutes      = require('./modules/doctor-side/routes/doctorAuth');
const patientRoutes     = require('../src/modules/patient-side/routes/patientAuth');//route corrected
// const pharmacistRoutes  = require('./modules/pharmacist-side/routes/pharmacistAuth');
// app.use('/api/doctor',     doctorRoutes);
app.use('/api/patient',    patientRoutes);
// app.use('/api/pharmacist', pharmacistRoutes);

// const clinicPublicRoutes = require('./modules/clinic-admin-side/routes/clinicPublic');
// app.use('/api/public/clinics', clinicPublicRoutes);

// ── Health check ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Carely API', timestamp: new Date() });
});

// ── 404 handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found.` });
});

// ── Global error handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: err.message || 'Internal server error.' });
});

module.exports = app;