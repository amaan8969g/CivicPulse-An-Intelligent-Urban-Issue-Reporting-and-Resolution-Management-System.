const Quiz = require('../models/Quiz');
const QuizAttempt = require('../models/QuizAttempt');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// Get Quiz by Lesson ID (or auto-seed mock quiz for demo if none exists)
exports.getQuizByLesson = catchAsync(async (req, res, next) => {
  const { lessonId } = req.params;

  let quiz = await Quiz.findOne({ lesson: lessonId });

  if (!quiz) {
    // Seed default quiz questions for demonstration
    quiz = await Quiz.create({
      lesson: lessonId,
      title: 'Lesson Concept Review Quiz',
      passingScore: 70,
      timeLimitMinutes: 10,
      questions: [
        {
          questionText: 'What is the primary role of JWT tokens in web applications?',
          options: [
            'Storing database passwords safely',
            'Stateless user authentication & authorization',
            'Encrypting server hard drives',
            'Compressing video streaming files',
          ],
          correctOptionIndex: 1,
          explanation: 'JWT tokens carry cryptographically signed payloads allowing servers to verify user identities statelessly.',
        },
        {
          questionText: 'Which HTTP method should be used for updating existing resource fields?',
          options: ['GET', 'POST', 'PUT / PATCH', 'DELETE'],
          correctOptionIndex: 2,
          explanation: 'PUT replaces an entire entity or resource, while PATCH updates partial fields of an existing entity.',
        },
        {
          questionText: 'What purpose does Mongoose serve in a Node.js + Express backend?',
          options: [
            'Object Data Modeling (ODM) layer for MongoDB',
            'CSS UI styling framework',
            'Client-side state manager',
            'Video processing daemon',
          ],
          correctOptionIndex: 0,
          explanation: 'Mongoose provides a schema-based solution to model application data with validation, middleware, and query building.',
        },
      ],
    });
  }

  res.status(200).json({
    status: 'success',
    data: { quiz },
  });
});

// Submit Quiz Attempt
exports.submitQuizAttempt = catchAsync(async (req, res, next) => {
  const { quizId } = req.params;
  const { answers } = req.body; // Array of { questionIndex, selectedOption }

  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    return next(new AppError('Quiz not found', 404));
  }

  let correctCount = 0;
  answers.forEach((ans) => {
    const q = quiz.questions[ans.questionIndex];
    if (q && q.correctOptionIndex === ans.selectedOption) {
      correctCount++;
    }
  });

  const scorePercentage = Math.round((correctCount / quiz.questions.length) * 100);
  const passed = scorePercentage >= quiz.passingScore;

  const attempt = await QuizAttempt.create({
    student: req.user.id,
    quiz: quizId,
    score: scorePercentage,
    passed,
    answers,
  });

  res.status(200).json({
    status: 'success',
    message: passed ? 'Congratulations! You passed the quiz.' : 'Passing score not reached. Review lesson material and retry!',
    data: { attempt, correctCount, totalQuestions: quiz.questions.length },
  });
});
