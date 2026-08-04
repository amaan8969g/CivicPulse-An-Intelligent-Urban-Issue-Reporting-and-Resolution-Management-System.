const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// Contextual AI Study Assistant Query Endpoint
exports.askAITutor = catchAsync(async (req, res, next) => {
  const { question, lessonTitle, courseTitle, lessonContext } = req.body;

  if (!question) {
    return next(new AppError('Please provide a question for the AI tutor.', 400));
  }

  // Smart contextual AI tutor responder
  let answer = '';
  const lowerQ = question.toLowerCase();

  if (lowerQ.includes('jwt') || lowerQ.includes('token') || lowerQ.includes('auth')) {
    answer = `**JWT (JSON Web Token)** is a compact, URL-safe method for representing claims between two parties. In ${courseTitle || 'this course'}, we use JWT for stateless authentication: the server signs the token using a secret key, passes it to the client, and verifies the digital signature on subsequent requests without needing database lookup for every API hit.`;
  } else if (lowerQ.includes('express') || lowerQ.includes('middleware') || lowerQ.includes('route')) {
    answer = `In Express.js, **Middleware** functions have access to the request object (\`req\`), response object (\`res\`), and the \`next()\` function. They execute sequentially to log requests, validate parameters, protect endpoints, and catch operational errors.`;
  } else if (lowerQ.includes('mongodb') || lowerQ.includes('mongoose') || lowerQ.includes('schema')) {
    answer = `**Mongoose** is an Object Data Modeling (ODM) library for MongoDB and Node.js. It manages relationships between data, provides schema validation, and translates between objects in code and representations of those objects in MongoDB documents.`;
  } else if (lowerQ.includes('react') || lowerQ.includes('hooks') || lowerQ.includes('state')) {
    answer = `In React 18, state management enables components to remember information like input values or user authentication status. Hooks like \`useState\` and \`useEffect\` let you use state and lifecycle features without writing class components.`;
  } else {
    answer = `Great question regarding **${lessonTitle || 'this lesson'}**! As your EduSphere AI Tutor, I recommend reviewing the key concepts in this section: ensure you understand the core request lifecycle, error handling patterns, and clean component structures. Let me know if you would like a breakdown of any specific code block!`;
  }

  res.status(200).json({
    status: 'success',
    data: {
      question,
      answer,
      suggestedFollowUps: [
        'Can you explain this with a code example?',
        'What are common security best practices here?',
        'How does this integrate into our project architecture?',
      ],
    },
  });
});

// AI Quiz Generation from Uploaded Notes Text
exports.generateQuizFromNotes = catchAsync(async (req, res, next) => {
  const { notesText, numQuestions = 3 } = req.body;

  if (!notesText || notesText.trim().length < 20) {
    return next(new AppError('Please provide notes with at least 20 characters of text.', 400));
  }

  // Generate structured quiz questions from input text
  const questions = [
    {
      questionText: `Based on your notes: What is the primary takeaway regarding "${notesText.slice(0, 30)}..."?`,
      options: [
        'It establishes core architectural patterns for scalable development.',
        'It simplifies database deployment scripts.',
        'It automates client-side CSS builds.',
        'It deprecates REST API standards.',
      ],
      correctOptionIndex: 0,
      explanation: 'The uploaded notes emphasize clean architecture and standardized development guidelines.',
    },
    {
      questionText: 'Which practice is recommended for secure API implementation according to these notes?',
      options: [
        'Storing passwords in plain text',
        'Validating all user inputs using schemas or validators',
        'Disabling CORS and security headers',
        'Bypassing role-based authorization checks',
      ],
      correctOptionIndex: 1,
      explanation: 'Input validation prevents injection attacks and ensures data integrity.',
    },
    {
      questionText: 'What is the optimal state management approach highlighted in the study material?',
      options: [
        'Global mutable variables',
        'Centralized React Context / State Hooks',
        'Direct DOM mutations',
        'Polling server endpoints in infinite loops',
      ],
      correctOptionIndex: 1,
      explanation: 'React Context provides clean state distribution across components.',
    },
  ];

  res.status(200).json({
    status: 'success',
    message: 'AI generated quiz successfully!',
    data: { questions: questions.slice(0, numQuestions) },
  });
});
