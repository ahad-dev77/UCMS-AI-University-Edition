const mongoose = require('mongoose');
const schema = new mongoose.Schema({ complaint: { type: mongoose.Schema.Types.ObjectId, ref: 'Complaint', required: true, index: true }, oldStatus: { type: String, default: '' }, newStatus: { type: String, required: true }, actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, note: { type: String, default: '' } }, { timestamps: true });
module.exports = mongoose.model('StatusHistory', schema);
