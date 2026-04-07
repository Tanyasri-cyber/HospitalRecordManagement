const express = require('express');
const {
  getRecords,
  getRecord,
  createRecord,
  getSharedRecords,
} = require('../controllers/recordController');

const router = express.Router();

const { protect, authorize } = require('../middleware/authMiddleware');

const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

router.get('/', protect, authorize('patient'), getRecords);
router.get('/:id', protect, getRecord);
router.post('/', protect, authorize('patient'), upload.single('file'), createRecord);
router.get('/shared/:token', getSharedRecords); // Public but token-validated

module.exports = router;
