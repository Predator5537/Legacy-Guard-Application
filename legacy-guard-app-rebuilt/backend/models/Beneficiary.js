const mongoose = require('mongoose');

const BeneficiarySchema = new mongoose.Schema({
  lockerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Locker',
    required: true
  },
  beneficiaryName: {
    type: String,
    required: true
  },
  relationship: {
    type: String,
    required: true
  },
  expirationDate: {
    type: Date,
    required: false
  },
  attorney: {
    name: { type: String },
    experience: { type: Number },
    lawFirm: { type: String },
    photoUrl: { type: String }
  },
  govId: {
    type: Buffer, // stores the uploaded government ID file in binary
    required: false
  },
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Beneficiary', BeneficiarySchema);
