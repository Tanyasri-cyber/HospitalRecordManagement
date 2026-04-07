const AccessControl = require('../models/AccessControl');
const crypto = require('crypto');

// @desc    Generate a sharing link for medical records
// @route   POST /api/access/generate
// @access  Private (Patient)
exports.generateAccessLink = async (req, res, next) => {
    try {
        const { durationHours } = req.body; // e.g. 24, 48
        const secureToken = crypto.randomBytes(20).toString('hex');
        const expiryTime = new Date(Date.now() + (durationHours || 24) * 60 * 60 * 1000);

        const access = await AccessControl.create({
            patientId: req.user.id,
            secureToken,
            expiryTime
        });

        res.status(201).json({
            success: true,
            data: {
                token: secureToken,
                link: `${process.env.CLIENT_URL}/records/shared/${secureToken}`,
                expiry: expiryTime
            }
        });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Revoke sharing link
// @route   DELETE /api/access/revoke/:token
// @access  Private (Patient)
exports.revokeAccessLink = async (req, res, next) => {
    try {
        const access = await AccessControl.findOneAndDelete({ secureToken: req.params.token, patientId: req.user.id });

        if (!access) {
            return res.status(404).json({ success: false, message: 'Link not found' });
        }

        res.status(200).json({ success: true, message: 'Access revoked' });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Get all sharing links for current patient
// @route   GET /api/access
// @access  Private (Patient)
exports.getMyLinks = async (req, res, next) => {
    try {
        const links = await AccessControl.find({ patientId: req.user.id }).sort('-createdAt');
        res.status(200).json({ success: true, count: links.length, data: links });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};
