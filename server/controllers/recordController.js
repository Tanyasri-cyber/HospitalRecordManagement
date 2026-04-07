const MedicalRecord = require('../models/MedicalRecord');
const User = require('../models/User');
const AccessControl = require('../models/AccessControl');
const cloudinary = require('cloudinary').v2;

// @desc    Get all records for current patient
// @route   GET /api/records
// @access  Private (Patient)
exports.getRecords = async (req, res, next) => {
  try {
    const records = await MedicalRecord.find({ patientId: req.user.id }).sort('-date');
    res.status(200).json({ success: true, count: records.length, data: records });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Create new medical record
// @route   POST /api/records
// @access  Private (Patient)
exports.createRecord = async (req, res, next) => {
  try {
    req.body.patientId = req.user.id;

    // Handle file upload if present
    if (req.file) {
        try {
            // Upload to Cloudinary if credentials exist
            if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_CLOUD_NAME !== 'temp_name') {
                const result = await cloudinary.uploader.upload(req.file.path, {
                    folder: 'medical_records',
                });
                req.body.fileURL = result.secure_url;
            } else {
                // Fallback to local storage (served via static middleware)
                req.body.fileURL = `/uploads/${req.file.filename}`;
            }
        } catch (uploadError) {
            console.error('Cloudinary error, falling back to local:', uploadError);
            req.body.fileURL = `/uploads/${req.file.filename}`;
        }
    }

    const record = await MedicalRecord.create(req.body);
    res.status(201).json({ success: true, data: record });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Get single record
// @route   GET /api/records/:id
// @access  Private
exports.getRecord = async (req, res, next) => {
  try {
    const record = await MedicalRecord.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ success: false, message: 'Record not found' });
    }

    // Check ownership or shared access
    if (record.patientId.toString() !== req.user.id && req.user.role !== 'doctor') {
      return res.status(401).json({ success: false, message: 'Not authorized to view this record' });
    }

    res.status(200).json({ success: true, data: record });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    View shared records (Doctor)
// @route   GET /api/records/shared/:token
// @access  Public (Validated by token)
exports.getSharedRecords = async (req, res, next) => {
    try {
        const access = await AccessControl.findOne({
            secureToken: req.params.token,
            expiryTime: { $gt: Date.now() }
        });

        if (!access) {
            return res.status(401).json({ success: false, message: 'Invalid or expired token' });
        }

        const records = await MedicalRecord.find({ patientId: access.patientId }).sort('-date');
        res.status(200).json({ success: true, count: records.length, data: records });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};
