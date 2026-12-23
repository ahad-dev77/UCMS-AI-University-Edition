const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const { asyncHandler } = require('../utils/http');
const cookieOptions = () => ({ httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 7 * 24 * 60 * 60 * 1000, path: '/' });
const safeUser = user => ({ id: user._id, name: user.name, email: user.email, role: user.role, department: user.department, office: user.office, studentId: user.studentId, program: user.program, semester: user.semester, designation: user.designation });
router.post('/signup', asyncHandler(async (req, res) => {
  const { name, email, password, department, studentId, program, semester } = req.body;
  if (!name || !email || !password || !department || !studentId) return res.status(400).json({ message: 'Name, university email, student ID, department and password are required.' });
  if (String(password).length < 8) return res.status(400).json({ message: 'Password must contain at least 8 characters.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Enter a valid email address.' });
  if (await User.exists({ $or: [{ email: email.toLowerCase() }, { studentId }] })) return res.status(409).json({ message: 'An account with this email or student ID already exists.' });
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 12), department, studentId, program: program || '', semester: semester || '', role: 'student' });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie('ucms_token', token, cookieOptions()).status(201).json({ user: safeUser(user), message: 'Student account created successfully.' });
}));
router.post('/login', asyncHandler(async (req, res) => {
  const { email, password, portal } = req.body;
  const user = await User.findOne({ email: String(email || '').toLowerCase() }).select('+password');
  if (!user || !user.isActive || !(await bcrypt.compare(password || '', user.password))) return res.status(401).json({ message: 'Invalid email or password.' });
  if (portal && user.role !== portal) return res.status(403).json({ message: `This account is not registered for the ${portal === 'admin' ? 'University Admin' : portal.toUpperCase()} portal.` });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie('ucms_token', token, cookieOptions()).json({ user: safeUser(user), message: 'Welcome back.' });
}));
router.post('/logout', (req, res) => res.clearCookie('ucms_token', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/' }).json({ message: 'Signed out successfully.' }));
router.get('/me', protect, (req, res) => res.json({ user: safeUser(req.user) }));
module.exports = router;
