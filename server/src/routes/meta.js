const router = require('express').Router();
const Category = require('../models/Category');
const Notification = require('../models/Notification');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const { asyncHandler } = require('../utils/http');
router.get('/categories', protect, asyncHandler(async (_req, res) => res.json({ categories: await Category.find({ isActive: true }).sort({ name: 1 }) })));
router.get('/staff', protect, asyncHandler(async (req, res) => {
  const filter = req.user.role === 'admin' ? { role: 'staff', isActive: true } : { role: 'staff', department: req.user.department, isActive: true };
  res.json({ staff: await User.find(filter).select('name email role office department').sort({ name: 1 }) });
}));
router.get('/notifications', protect, asyncHandler(async (req, res) => res.json({ notifications: await Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(30) })));
router.patch('/notifications/:id/read', protect, asyncHandler(async (req, res) => {
  const item = await Notification.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, { readAt: new Date() }, { new: true });
  if (!item) return res.status(404).json({ message: 'Notification not found.' });
  res.json({ notification: item });
}));
module.exports = router;
