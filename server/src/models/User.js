const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['student', 'staff', 'hod', 'admin'], default: 'student' },
  department: { type: String, trim: true, default: '', index: true },
  office: { type: String, trim: true, default: '' },
  studentId: { type: String, trim: true, default: '' },
  program: { type: String, trim: true, default: '' },
  semester: { type: String, trim: true, default: '' },
  designation: { type: String, trim: true, default: '' },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model('User', userSchema);
