const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  complaintId: { type: String, unique: true, index: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 150 },
  description: { type: String, required: true, trim: true, maxlength: 5000 },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  location: { type: String, trim: true, default: '' },
  department: { type: String, trim: true, default: '', index: true },
  status: { type: String, enum: ['Submitted', 'Under Review', 'In Progress', 'Resolved', 'Rejected/Closed'], default: 'Submitted', index: true },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  assignedOffice: { type: String, default: '' },
  resolutionSummary: { type: String, default: '' },
  closingReason: { type: String, default: '' },
  attachments: [{ filename: String, originalName: String, path: String, mimeType: String, size: Number }]
}, { timestamps: true });
module.exports = mongoose.model('Complaint', schema);
