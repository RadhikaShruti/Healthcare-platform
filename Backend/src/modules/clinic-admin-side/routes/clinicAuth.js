// // backend/routes/clinicAuth.js
// const express    = require('express');
// const router     = express.Router();
// const authctrl       = require('../../clinic-admin-side/controllers/clinicAuthController');//route corrected
// const doctorCtrl      = require('../controllers/doctorController');
// // console.log(authctrl);
// const upload     = require('../../../../src/common/middleware/upload');//route corrected
// const { verifyToken } = require('../../../../src/common/middleware/auth');//route corrected

// // Public
// router.post('/register',        ctrl.registerInitial);   // Steps 1–3
// router.post('/login',           ctrl.login);
// router.post('/create-account', ctrl.createAccount);

// // Protected — require JWT from step 1 onward
// router.post('/:clinicId/legal',
//   verifyToken,
//   upload.single('certificate'),
//   ctrl.saveLegal                                          // Step 4
// );

// router.post('/:clinicId/services',
//   verifyToken,
//   ctrl.saveServices                                       // Step 5
// );

// router.post('/:clinicId/media',
//   verifyToken,
//   upload.fields([
//     { name: 'logo',           maxCount: 1 },
//     { name: 'clinic_images',  maxCount: 5 },
//   ]),
//   ctrl.saveMedia                                          // Step 6
// );




// module.exports = router;











// updated

// backend/src/modules/clinic-admin-side/routes/clinicAuth.js
const express         = require('express');
const router          = express.Router();
const authCtrl        = require('../controllers/clinicAuthController');
const doctorCtrl      = require('../controllers/doctorController');
const { verifyToken } = require('../../../../src/common/middleware/auth');
const upload          = require('../../../../src/common/middleware/upload');

// ── Public ───────────────────────────────────────────────────────────────────
router.post('/create-account', authCtrl.createAccount);
router.post('/login',          authCtrl.login);

// ── Clinic registration (protected) ─────────────────────────────────────────
router.post('/register',                 verifyToken,                                             authCtrl.registerInitial);
router.post('/:clinicId/legal',          verifyToken, upload.single('certificate'),               authCtrl.saveLegal);
router.post('/:clinicId/services',       verifyToken,                                             authCtrl.saveServices);
router.post('/:clinicId/media',          verifyToken, upload.fields([{ name: 'logo', maxCount: 1 }, { name: 'clinic_images', maxCount: 5 }]), authCtrl.saveMedia);

// ── Doctor management (protected) ───────────────────────────────────────────
router.get   ('/doctors',            verifyToken, doctorCtrl.getDoctors);
router.post  ('/doctors',            verifyToken, doctorCtrl.addDoctor);
router.put   ('/doctors/:id',        verifyToken, doctorCtrl.updateDoctor);
router.patch ('/doctors/:id/status', verifyToken, doctorCtrl.toggleDoctorStatus);

module.exports = router;

