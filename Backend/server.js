// backend/server.js
require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const path    = require('path');


const app = require('./src/App');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
// app.use('/api/clinic-auth', require('./src/modules/clinic-admin-side/routes/clinicAuth'));

// Health check
// app.get('/api/health', (_, res) => res.json({ status: 'ok', service: 'Carely API' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Carely API running on port ${PORT}`));
