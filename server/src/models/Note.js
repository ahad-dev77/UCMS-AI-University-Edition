const mongoose = require('mongoose');
const schema = new mongoose.Schema({ complaint: { type: mongoose.Schema.Types.ObjectId, ref: 'Complaint', required: true, index: true }, author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, text: { type: String, required: true, maxlength: 3000 }, visibility: { type: String, enum: ['student','internal'], default: 'student' } }, { timestamps: true });
module.exports = mongoose.model('Note', schema);
