// backend/src/modules/patient-side/routes/patientAuth.js
const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/patientAuthController');
console.log(ctrl);


// Public routes
router.post('/signup', ctrl.signup);  // POST /api/patient/signup
router.post('/login',  ctrl.login);   // POST /api/patient/login
console.log(typeof ctrl.signup, typeof ctrl.login);

module.exports = router;
