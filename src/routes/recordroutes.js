const router = require('express').Router();
const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord
} = require('../controllers/recordController');

const { auth } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// Admin only
router.post('/', auth, authorize('admin'), createRecord);
router.put('/:id', auth, authorize('admin'), updateRecord);
router.delete('/:id', auth, authorize('admin'), deleteRecord);

// Admin + Analyst can view
router.get('/', auth, authorize('admin', 'analyst'), getRecords);

module.exports = router;