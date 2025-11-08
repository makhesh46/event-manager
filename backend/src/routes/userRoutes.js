const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  getActivityHistory,
  getAllUsers,
  getUser,
  updateUser,
  deleteUser
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.route('/profile')
  .get(protect, getProfile)
  .put(protect, upload.single('profilePicture'), updateProfile);

router.route('/activity')
  .get(protect, getActivityHistory);

router.route('/')
  .get(protect, authorize('admin'), getAllUsers);

router.route('/:id')
  .get(protect, authorize('admin'), getUser)
  .put(protect, authorize('admin'), updateUser)
  .delete(protect, authorize('admin'), deleteUser);

module.exports = router;
