const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const Lesson = require('../models/Lesson');
const Module = require('../models/Module');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// Enroll in a course
exports.enrollCourse = catchAsync(async (req, res, next) => {
  const { courseId } = req.params;

  const course = await Course.findById(courseId);
  if (!course || !course.isPublished) {
    return next(new AppError('Course not found or not published', 404));
  }

  const existing = await Enrollment.findOne({ student: req.user.id, course: courseId });
  if (existing) {
    return res.status(200).json({
      status: 'success',
      message: 'Already enrolled in this course',
      data: { enrollment: existing },
    });
  }

  const enrollment = await Enrollment.create({
    student: req.user.id,
    course: courseId,
    completedLessons: [],
    progressPercentage: 0,
  });

  res.status(201).json({
    status: 'success',
    message: 'Enrolled successfully!',
    data: { enrollment },
  });
});

// Get logged-in student's enrollments
exports.getMyEnrollments = catchAsync(async (req, res, next) => {
  const enrollments = await Enrollment.find({ student: req.user.id })
    .populate({
      path: 'course',
      select: 'title slug thumbnail level price instructor category',
      populate: [
        { path: 'instructor', select: 'name avatar' },
        { path: 'category', select: 'name' },
      ],
    })
    .sort('-updatedAt');

  res.status(200).json({
    status: 'success',
    results: enrollments.length,
    data: { enrollments },
  });
});

// Mark / Toggle Lesson Completion
exports.completeLesson = catchAsync(async (req, res, next) => {
  const { courseId, lessonId } = req.params;

  let enrollment = await Enrollment.findOne({ student: req.user.id, course: courseId });
  if (!enrollment) {
    return next(new AppError('You are not enrolled in this course', 403));
  }

  // Get total lessons count in course
  const modules = await Module.find({ course: courseId });
  const moduleIds = modules.map((m) => m._id);
  const totalLessons = await Lesson.countDocuments({ module: { $in: moduleIds } });

  const lessonObjectId = lessonId;
  const isCompleted = enrollment.completedLessons.includes(lessonObjectId);

  if (isCompleted) {
    // Unmark
    enrollment.completedLessons = enrollment.completedLessons.filter(
      (id) => id.toString() !== lessonId
    );
  } else {
    // Mark completed
    enrollment.completedLessons.push(lessonObjectId);
  }

  const completedCount = enrollment.completedLessons.length;
  const percentage = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 100;

  enrollment.progressPercentage = Math.min(percentage, 100);
  if (enrollment.progressPercentage >= 100 && !enrollment.isCompleted) {
    enrollment.isCompleted = true;
    enrollment.completedAt = new Date();
  }

  await enrollment.save();

  res.status(200).json({
    status: 'success',
    message: isCompleted ? 'Lesson unmarked' : 'Lesson completed!',
    data: { enrollment },
  });
});
