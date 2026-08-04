const express = require('express');
const aiController = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.post('/ask', aiController.askAITutor);
router.post('/generate-quiz', aiController.generateQuizFromNotes);

module.exports = router;
