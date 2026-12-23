const router = require('express').Router();
const multer = require('multer');
const path = require('path');
const crypto = require('crypto');
const Complaint = require('../models/Complaint');
const Category = require('../models/Category');
const StatusHistory = require('../models/StatusHistory');
const Notification = require('../models/Notification');
const User = require('../models/User');
const { protect, allow } = require('../middleware/auth');
const { asyncHandler } = require('../utils/http');
router.use(protect);
const storage = multer.diskStorage({ destination: path.join(__dirname, '../../uploads'), filename: (_req, file, cb) => cb(null, `${Date.now()}-${crypto.randomBytes(5).toString('hex')}${path.extname(file.originalname).toLowerCase()}`) });
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024, files: 3 }, fileFilter: (_req, file, cb) => ['image/jpeg','image/png','application/pdf'].includes(file.mimetype) ? cb(null, true) : cb(new Error('Only JPG, PNG and PDF files are allowed.')) });
const inScope = (user, c) => user.role === 'admin' || (['staff','hod'].includes(user.role) && user.department && c.department === user.department && (user.role === 'hod' || (
  (c.assignedTo && String(c.assignedTo._id || c.assignedTo) === String(user._id)) ||
  (!c.assignedTo && !c.assignedOffice) ||
  (user.office && c.assignedOffice === user.office))));
const populate = q => q.populate('student', 'name email department').populate('category', 'name').populate('assignedTo', 'name email office');
router.get('/', asyncHandler(async (req, res) => {
  const { status, category, search, from, to } = req.query;
  const filter = {};
  if (req.user.role === 'student') filter.student = req.user._id;
  if (req.user.role === 'hod') filter.department = req.user.department;
  if (req.user.role === 'staff') { filter.department = req.user.department; filter.$or = [{ assignedTo: req.user._id }, ...(req.user.office ? [{ assignedOffice: req.user.office }] : []), { assignedTo: null, assignedOffice: { $in: ['', null] } }]; }
  if (status) filter.status = status;
  if (category) filter.category = category;
  const esc = v => [...String(v)].map(ch => '.*+?^${}()|[]\\'.includes(ch) ? '\\' + ch : ch).join('');
  if (search) filter.$and = [...(filter.$and || []), { $or: [{ complaintId: new RegExp(esc(search), 'i') }, { title: new RegExp(esc(search), 'i') }, { description: new RegExp(esc(search), 'i') }] }];
  if (from || to) filter.createdAt = { ...(from ? { $gte: new Date(from) } : {}), ...(to ? { $lte: new Date(`${to}T23:59:59`) } : {}) };
  const complaints = await populate(Complaint.find(filter).sort({ createdAt: -1 }));
  res.json({ complaints });
}));
router.post('/', allow('student'), upload.array('attachments', 3), asyncHandler(async (req, res) => {
  const { title, description, category, location } = req.body;
  if (!title?.trim() || !description?.trim() || !category) return res.status(400).json({ message: 'Title, description and category are required.' });
  if (!await Category.exists({ _id: category, isActive: true })) return res.status(400).json({ message: 'Choose an active complaint category.' });
  const complaint = await Complaint.create({ student: req.user._id, title, description, category, location, department: req.user.department || '', complaintId: `UCMS-${Date.now().toString().slice(-8)}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`, attachments: (req.files || []).map(f => ({ filename: f.filename, originalName: f.originalname, path: `/uploads/${f.filename}`, mimeType: f.mimetype, size: f.size })) });
  await StatusHistory.create({ complaint: complaint._id, oldStatus: '', newStatus: 'Submitted', actor: req.user._id, note: 'Complaint submitted.' });
  const team = await User.find({ isActive: true, $or: [{ role: 'admin' }, { role: { $in: ['staff','hod'] }, department: req.user.department }] }).select('_id');
  if (team.length) await Notification.insertMany(team.map(u => ({ user: u._id, complaint: complaint._id, message: `New complaint ${complaint.complaintId} was submitted.` })));
  await Notification.create({ user: req.user._id, complaint: complaint._id, message: `Your complaint ${complaint.complaintId} was submitted successfully.` });
  res.status(201).json({ complaint: await populate(Complaint.findById(complaint._id)), message: 'Complaint submitted successfully.' });
}));
router.get('/:id', asyncHandler(async (req, res) => {
  const complaint = await populate(Complaint.findById(req.params.id));
  if (!complaint) return res.status(404).json({ message: 'Complaint not found.' });
  if (req.user.role === 'student' && !complaint.student._id.equals(req.user._id)) return res.status(403).json({ message: 'You can only view complaints submitted by your account.' });
  if (['staff','hod'].includes(req.user.role) && !inScope(req.user, complaint)) return res.status(403).json({ message: 'This complaint is outside your assigned scope.' });
  const [history, notes] = await Promise.all([StatusHistory.find({ complaint: complaint._id }).populate('actor', 'name role').sort({ createdAt: 1 }), require('../models/Note').find({ complaint: complaint._id, ...(req.user.role === 'student' ? { visibility: 'student' } : {}) }).populate('author', 'name role').sort({ createdAt: 1 })]);
  res.json({ complaint, history, notes });
}));
router.post('/:id/follow-up', allow('student'), asyncHandler(async (req, res) => {
  const complaint = await Complaint.findOne({ _id: req.params.id, student: req.user._id });
  if (!complaint) return res.status(404).json({ message: 'Complaint not found.' });
  if (!req.body.text?.trim()) return res.status(400).json({ message: 'Follow-up text is required.' });
  const Note = require('../models/Note');
  const note = await Note.create({ complaint: complaint._id, author: req.user._id, text: req.body.text.trim(), visibility: 'student' });
  res.status(201).json({ note });
}));
router.post('/:id/notes', allow('staff','hod','admin'), asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) return res.status(404).json({ message: 'Complaint not found.' });
  if (['staff','hod'].includes(req.user.role) && !inScope(req.user, complaint)) return res.status(403).json({ message: 'This complaint is outside your assigned scope.' });
  if (!req.body.text?.trim()) return res.status(400).json({ message: 'Note text is required.' });
  const Note = require('../models/Note');
  const note = await Note.create({ complaint: complaint._id, author: req.user._id, text: req.body.text.trim(), visibility: req.body.visibility === 'student' ? 'student' : 'internal' });
  res.status(201).json({ note });
}));
router.patch('/:id/assign', allow('staff','hod','admin'), asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) return res.status(404).json({ message: 'Complaint not found.' });
  if (['staff','hod'].includes(req.user.role) && !inScope(req.user, complaint)) return res.status(403).json({ message: 'You cannot assign a complaint outside your office.' });
  const target = await User.findById(req.body.assignedTo);
  if (!target || target.role !== 'staff' || target.department !== complaint.department || !target.isActive) return res.status(400).json({ message: 'Select an active staff member.' });
  complaint.assignedTo = target._id; complaint.assignedOffice = req.body.assignedOffice || target.office || '';
  await complaint.save();
  await Notification.create({ user: complaint.student, complaint: complaint._id, message: `Your complaint ${complaint.complaintId} has been assigned for processing.` });
  res.json({ complaint: await populate(Complaint.findById(complaint._id)), message: 'Complaint assigned.' });
}));
router.patch('/:id/status', allow('staff','hod','admin'), asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) return res.status(404).json({ message: 'Complaint not found.' });
  if (['staff','hod'].includes(req.user.role) && !inScope(req.user, complaint)) return res.status(403).json({ message: 'This complaint is outside your assigned scope.' });
  const allowed = ['Submitted','Under Review','In Progress','Resolved','Rejected/Closed'];
  const next = req.body.status;
  if (!allowed.includes(next)) return res.status(400).json({ message: 'Invalid complaint status.' });
  if (next === 'Resolved' && !req.body.resolutionSummary?.trim()) return res.status(400).json({ message: 'A resolution summary is required before resolving a complaint.' });
  if (next === 'Rejected/Closed' && !req.body.reason?.trim()) return res.status(400).json({ message: 'A reason is required to close or reject a complaint.' });
  const old = complaint.status;
  complaint.status = next;
  if (next === 'Resolved') complaint.resolutionSummary = req.body.resolutionSummary.trim();
  if (next === 'Rejected/Closed') complaint.closingReason = req.body.reason.trim();
  await complaint.save();
  await StatusHistory.create({ complaint: complaint._id, oldStatus: old, newStatus: next, actor: req.user._id, note: req.body.note || req.body.reason || req.body.resolutionSummary || '' });
  await Notification.create({ user: complaint.student, complaint: complaint._id, message: `Complaint ${complaint.complaintId} status changed to ${next}.` });
  res.json({ complaint: await populate(Complaint.findById(complaint._id)), message: 'Complaint status updated.' });
}));
module.exports = router;
