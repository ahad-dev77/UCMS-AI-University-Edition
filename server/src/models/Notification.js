const mongoose = require('mongoose');
const schema = new mongoose.Schema({ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, complaint: { type: mongoose.Schema.Types.ObjectId, ref: 'Complaint' }, message: { type: String, required: true }, readAt: { type: Date, default: null } }, { timestamps: true });
module.exports = mongoose.model('Notification', schema);
