const express = require('express');
const {
  generateAccessLink,
  revokeAccessLink,
  getMyLinks,
} = require('../controllers/accessController');

const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getMyLinks);
router.post('/generate', protect, generateAccessLink);
router.delete('/revoke/:token', protect, revokeAccessLink);

module.exports = router;
