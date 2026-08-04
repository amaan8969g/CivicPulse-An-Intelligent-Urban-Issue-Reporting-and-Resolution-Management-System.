const express = require('express');
const adminController = require('../controllers/adminController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect, restrictTo('admin'));

router.get('/stats', adminController.getSystemStats);
router.get('/users', adminController.getUsers);
router.put('/users/:id/role', adminController.updateUserRole);
router.get('/instructors/pending', adminController.getPendingInstructors);
router.patch('/instructors/:id/approve', adminController.approveInstructor);
router.patch('/instructors/:id/reject', adminController.rejectInstructor);

module.exports = router;
