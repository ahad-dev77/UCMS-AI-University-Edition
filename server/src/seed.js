require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const Category = require('./models/Category');
const Complaint = require('./models/Complaint');
const categories = [
  ['Academic', 'Classes, grading, exams and teaching issues'],
  ['Hostel & Accommodation', 'Hostel rooms, mess and facilities'],
  ['Library', 'Library services and resources'],
  ['IT & Network', 'Wi-Fi, portal, labs and computers'],
  ['Fee & Finance', 'Fee challans, scholarships and refunds'],
  ['Harassment & Discipline', 'Misconduct and safety concerns'],
  ['Transport', 'University transport services'],
  ['Other', 'Anything that does not fit above']
];
(async () => {
  try {
    await connectDB();
    const adminEmail = process.env.INITIAL_ADMIN_EMAIL;
    const adminPassword = process.env.INITIAL_ADMIN_PASSWORD;
    if (adminEmail && adminPassword) {
      if (adminPassword.length < 12) throw new Error('INITIAL_ADMIN_PASSWORD must contain at least 12 characters.');
      const password = await bcrypt.hash(adminPassword, 12);
      await User.updateOne({ email: adminEmail.toLowerCase() }, { $set: { name: process.env.INITIAL_ADMIN_NAME || 'University Administrator', email: adminEmail.toLowerCase(), password, role: 'admin', department: 'Administration', office: 'University Administration', isActive: true } }, { upsert: true });
      console.log('Initial University Admin account configured from private environment settings.');
    } else {
      console.log('No initial admin credentials supplied; existing accounts were left unchanged.');
    }
    for (const [name, description] of categories) await Category.updateOne({ name }, { $setOnInsert: { name, description, isActive: true } }, { upsert: true });
    const legacyComplaints = await Complaint.find({ $or: [{ department: '' }, { department: { $exists: false } }] }).populate('student', 'department');
    for (const item of legacyComplaints) {
      if (item.student?.department) { item.department = item.student.department; await item.save(); }
    }
    console.log(`Categories ready: ${categories.length}`);
    console.log(`Legacy complaint department records updated: ${legacyComplaints.length}`);
  } catch (error) { console.error('Seed failed:', error.message); process.exitCode = 1; }
  finally { await mongoose.disconnect(); }
})();
