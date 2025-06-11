const mongoose = require('mongoose');

const LockerSchema = new mongoose.Schema({
  name: String,
  description: String,
  passwords: [String],
  usernames: [String],
  loginUrls: [String],
  document: {
    filename: String,
    contentType: String,
    data: Buffer  // ✅ store file as Buffer
  },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  ownerEmail: String,
}, { timestamps: true });

module.exports = mongoose.model('Locker', LockerSchema);
