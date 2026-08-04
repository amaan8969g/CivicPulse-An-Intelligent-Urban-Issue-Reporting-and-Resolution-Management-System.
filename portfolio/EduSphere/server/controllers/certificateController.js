const crypto = require('crypto');
const Certificate = require('../models/Certificate');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const User = require('../models/User');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// Helper to generate unique certificate code & cryptographic hash
const generateCertData = (studentId, courseId) => {
  const code = `EDU-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const rawString = `${studentId}:${courseId}:${code}:EDUSPHERE_SECRET_2026`;
  const hash = crypto.createHash('sha256').update(rawString).digest('hex');
  return { code, hash };
};

// Issue or Fetch Certificate for a Course
exports.getCourseCertificate = catchAsync(async (req, res, next) => {
  const { courseId } = req.params;

  // Verify course exists
  const course = await Course.findById(courseId).populate('instructor', 'name');
  if (!course) {
    return next(new AppError('Course not found', 404));
  }

  // Check enrollment & progress
  const enrollment = await Enrollment.findOne({ student: req.user.id, course: courseId });
  if (!enrollment || enrollment.progressPercentage < 100) {
    return next(
      new AppError('You must complete 100% of course lessons before receiving your certificate.', 400)
    );
  }

  // Check existing certificate
  let certificate = await Certificate.findOne({ student: req.user.id, course: courseId })
    .populate('student', 'name email')
    .populate('course', 'title');

  if (!certificate) {
    const { code, hash } = generateCertData(req.user.id, courseId);
    certificate = await Certificate.create({
      certificateCode: code,
      student: req.user.id,
      course: courseId,
      verificationHash: hash,
    });
    certificate = await certificate.populate([
      { path: 'student', select: 'name email' },
      { path: 'course', select: 'title' },
    ]);
  }

  res.status(200).json({
    status: 'success',
    data: { certificate },
  });
});

// Verify Certificate Code (Public Verification Endpoint)
exports.verifyCertificate = catchAsync(async (req, res, next) => {
  const { code } = req.params;

  const certificate = await Certificate.findOne({ certificateCode: code.toUpperCase() })
    .populate('student', 'name email avatar')
    .populate('course', 'title instructor thumbnail')
    .populate({
      path: 'course',
      populate: { path: 'instructor', select: 'name' },
    });

  if (!certificate) {
    return res.status(404).json({
      status: 'fail',
      message: 'Certificate not found or invalid certificate code.',
      isValid: false,
    });
  }

  res.status(200).json({
    status: 'success',
    isValid: true,
    data: { certificate },
  });
});
