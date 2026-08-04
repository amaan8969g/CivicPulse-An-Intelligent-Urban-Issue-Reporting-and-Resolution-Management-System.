const express = require('express');
const certificateController = require('../controllers/certificateController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Public certificate verification
router.get('/verify/:code', certificateController.verifyCertificate);

// Protected user certificate generation
router.get('/course/:courseId', protect, certificateController.getCourseCertificate);

module.exports = router;
