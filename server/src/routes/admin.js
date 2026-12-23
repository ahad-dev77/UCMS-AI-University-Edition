const router = require('express').Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Category = require('../models/Category');
const Complaint = require('../models/Complaint');
const { protect, allow } = require('../middleware/auth');
const { asyncHandler } = require('../utils/http');
router.use(protect, allow('admin','hod'));
router.get('/users', asyncHandler(async (req, res) => { const filter = req.user.role === 'hod' ? { department: req.user.department, role: { $in: ['student','staff'] } } : {}; res.json({ users: await User.find(filter).select('-password').sort({ createdAt: -1 }) }); }));
router.post('/users', asyncHandler(async (req, res) => {
  const { name, email, password, role, department, office } = req.body;
  if (!name || !email || !password || !department || !['staff','hod'].includes(role) && req.user.role !== 'admin') return res.status(400).json({ message: 'Name, email, password and a valid role are required.' });
  if (!['staff','hod'].includes(role) || (req.user.role === 'hod' && role !== 'staff')) return res.status(403).json({ message: 'You cannot create this account type.' });
  if (req.user.role === 'hod' && department !== req.user.department) return res.status(403).json({ message: 'You can only create staff for your own department.' });
  if (password.length < 8) return res.status(400).json({ message: 'Password must contain at least 8 characters.' });
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 12), role, department, office });
  res.status(201).json({ user: await User.findById(user._id).select('-password'), message: 'Account created.' });
}));
router.patch('/users/:id', asyncHandler(async (req, res) => {
  const allowed = req.user.role === 'hod' ? ['name','office','isActive'] : ['name','role','department','office','isActive'];
  const update = Object.fromEntries(Object.entries(req.body).filter(([k]) => allowed.includes(k)));
  if (req.user.role === 'hod' && update.department && update.department !== req.user.department) return res.status(403).json({ message: 'You cannot move users to another department.' });
  if (update.role && !['student','staff','hod','admin'].includes(update.role)) return res.status(400).json({ message: 'Invalid role.' });
  const targetFilter = req.user.role === 'hod' ? { _id: req.params.id, department: req.user.department, role: { $in: ['student','staff'] } } : { _id: req.params.id };
  const user = await User.findOneAndUpdate(targetFilter, update, { new: true, runValidators: true }).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found.' });
  res.json({ user });
}));
router.use('/categories', allow('admin'));
router.get('/categories', asyncHandler(async (_req, res) => res.json({ categories: await Category.find().sort({ name: 1 }) })));
router.post('/categories', asyncHandler(async (req, res) => {
  if (!req.body.name?.trim()) return res.status(400).json({ message: 'Category name is required.' });
  const category = await Category.create({ name: req.body.name.trim(), description: req.body.description || '' });
  res.status(201).json({ category });
}));
router.patch('/categories/:id', asyncHandler(async (req, res) => {
  const update = {};
  if (typeof req.body.name === 'string') update.name = req.body.name.trim();
  if (typeof req.body.description === 'string') update.description = req.body.description;
  if (typeof req.body.isActive === 'boolean') update.isActive = req.body.isActive;
  const category = await Category.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
  if (!category) return res.status(404).json({ message: 'Category not found.' });
  res.json({ category });
}));
router.get('/reports', asyncHandler(async (req, res) => {
  const scope = req.user.role === 'hod' ? { department: req.user.department } : {};
  const [total, status, categories, recent] = await Promise.all([
    Complaint.countDocuments(scope),
    Complaint.aggregate([{ $match: scope }, { $group: { _id: '$status', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    Complaint.aggregate([{ $match: scope }, { $lookup: { from: 'categories', localField: 'category', foreignField: '_id', as: 'categoryInfo' } }, { $unwind: { path: '$categoryInfo', preserveNullAndEmptyArrays: true } }, { $group: { _id: '$categoryInfo.name', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    Complaint.find(scope).sort({ createdAt: -1 }).limit(6).populate('student','name').populate('category','name')
  ]);
  res.json({ total, status, categories, recent });
}));
module.exports = router;
