const express = require('express');
const quizController = require('../controllers/quizController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/lessons/:lessonId', quizController.getQuizByLesson);
router.post('/:quizId/submit', quizController.submitQuizAttempt);

module.exports = router;
