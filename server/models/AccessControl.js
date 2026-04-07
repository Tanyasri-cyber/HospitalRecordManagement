const mongoose = require('mongoose');
const crypto = require('crypto');

const accessControlSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  doctorId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: false,
  },
  secureToken: {
    type: String,
    required: true,
  },
  expiryTime: {
    type: Date,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Create secure token method
accessControlSchema.statics.generateToken = function () {
  return crypto.randomBytes(20).toString('hex');
};

module.exports = mongoose.model('AccessControl', accessControlSchema);
