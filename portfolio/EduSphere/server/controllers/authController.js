const User = require('../models/User');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');
const { createSendToken } = require('../utils/generateTokens');

// Register User
exports.register = catchAsync(async (req, res, next) => {
  const { name, email, password, role } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(new AppError('Email is already registered. Please sign in instead.', 400));
  }

  // Instructors start as unapproved until Admin approves them
  const assignedRole = role === 'instructor' ? 'instructor' : 'student';
  const isApproved = assignedRole === 'student'; // Students auto-approved, instructors pending

  const newUser = await User.create({
    name,
    email,
    password,
    role: assignedRole,
    isApprovedInstructor: isApproved,
  });

  createSendToken(newUser, 201, res, 'Registration successful!');
});

// Login User
exports.login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  // Fetch user with password field
  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await user.correctPassword(password, user.password))) {
    return next(new AppError('Incorrect email or password', 401));
  }

  createSendToken(user, 200, res, 'Login successful!');
});

// Get Current User Profile
exports.getMe = catchAsync(async (req, res, next) => {
  res.status(200).json({
    status: 'success',
    data: {
      user: req.user,
    },
  });
});

// Update Profile (Name, Bio, Avatar)
exports.updateProfile = catchAsync(async (req, res, next) => {
  const { name, bio, avatar } = req.body;

  const fieldsToUpdate = {};
  if (name) fieldsToUpdate.name = name;
  if (bio !== undefined) fieldsToUpdate.bio = bio;
  if (avatar) fieldsToUpdate.avatar = avatar;

  const updatedUser = await User.findByIdAndUpdate(req.user.id, fieldsToUpdate, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    status: 'success',
    message: 'Profile updated successfully!',
    data: {
      user: updatedUser,
    },
  });
});

// Update Password
exports.updatePassword = catchAsync(async (req, res, next) => {
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(req.user.id).select('+password');

  if (!(await user.correctPassword(currentPassword, user.password))) {
    return next(new AppError('Your current password is incorrect.', 401));
  }

  user.password = newPassword;
  await user.save();

  createSendToken(user, 200, res, 'Password updated successfully!');
});
