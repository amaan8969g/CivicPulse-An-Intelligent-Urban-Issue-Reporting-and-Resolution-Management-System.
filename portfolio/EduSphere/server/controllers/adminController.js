const User = require('../models/User');
const Course = require('../models/Course');
const Category = require('../models/Category');
const Enrollment = require('../models/Enrollment');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

// Get Overall System Platform Metrics
exports.getSystemStats = catchAsync(async (req, res, next) => {
  const [
    totalUsers,
    totalStudents,
    totalInstructors,
    pendingInstructors,
    totalCourses,
    publishedCourses,
    totalCategories,
    totalEnrollments,
    completedEnrollments,
    enrollmentsWithCourses,
    approvedInstructors,
    recentActiveStudents,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: 'student' }),
    User.countDocuments({ role: 'instructor' }),
    User.countDocuments({ role: 'instructor', isApprovedInstructor: false }),
    Course.countDocuments(),
    Course.countDocuments({ isPublished: true }),
    Category.countDocuments(),
    Enrollment.countDocuments(),
    Enrollment.countDocuments({ isCompleted: true }),
    Enrollment.find().populate('course', 'price').lean(),
    User.countDocuments({ role: 'instructor', isApprovedInstructor: true }),
    Enrollment.distinct('student'),
  ]);

  const totalRevenue = enrollmentsWithCourses.reduce((sum, enrollment) => {
    const price = Number(enrollment.course?.price || 0);
    return sum + price;
  }, 0);

  const activeStudents = recentActiveStudents.length;
  const completionRate = totalEnrollments > 0 ? Math.round((completedEnrollments / totalEnrollments) * 100) : 0;

  res.status(200).json({
    status: 'success',
    data: {
      stats: {
        totalUsers,
        totalStudents,
        totalInstructors,
        activeStudents,
        activeInstructors: approvedInstructors,
        pendingInstructors,
        totalCourses,
        publishedCourses,
        totalCategories,
        totalEnrollments,
        completedEnrollments,
        completionRate,
        totalRevenue,
      },
    },
  });
});

// Get User Accounts (Searchable)
exports.getUsers = catchAsync(async (req, res, next) => {
  const { search, role } = req.query;

  let query = {};
  if (role) query.role = role;
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  const users = await User.find(query).sort('-createdAt');

  res.status(200).json({
    status: 'success',
    results: users.length,
    data: { users },
  });
});

// Update User Role
exports.updateUserRole = catchAsync(async (req, res, next) => {
  const { role, isApprovedInstructor } = req.body;

  const updateData = {};
  if (role) updateData.role = role;
  if (isApprovedInstructor !== undefined) updateData.isApprovedInstructor = isApprovedInstructor;

  const user = await User.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    return next(new AppError('User not found', 404));
  }

  res.status(200).json({
    status: 'success',
    message: 'User updated successfully!',
    data: { user },
  });
});

// Get Pending Instructors Queue
exports.getPendingInstructors = catchAsync(async (req, res, next) => {
  const pendingInstructors = await User.find({
    role: 'instructor',
    isApprovedInstructor: false,
  }).sort('-createdAt');

  res.status(200).json({
    status: 'success',
    results: pendingInstructors.length,
    data: { pendingInstructors },
  });
});

// Approve Instructor
exports.approveInstructor = catchAsync(async (req, res, next) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isApprovedInstructor: true },
    { new: true }
  );

  if (!user) {
    return next(new AppError('User not found', 404));
  }

  res.status(200).json({
    status: 'success',
    message: `${user.name} has been approved as an official Instructor!`,
    data: { user },
  });
});

// Reject / Revoke Instructor
exports.rejectInstructor = catchAsync(async (req, res, next) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isApprovedInstructor: false },
    { new: true }
  );

  if (!user) {
    return next(new AppError('User not found', 404));
  }

  res.status(200).json({
    status: 'success',
    message: `Instructor status revoked for ${user.name}.`,
    data: { user },
  });
});
