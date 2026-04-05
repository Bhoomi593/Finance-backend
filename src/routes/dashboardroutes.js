const Router = require('express').Router();
const { summary, categoryBreakdown } = require('../controllers/dashboardController');

const { auth } = require('../middleware/authMiddleware');

router.get('/summary', auth, summary);
router.get('/categories', auth, categoryBreakdown);

module.exports = router;const router = require('express').Router();
const { summary } = require('../controllers/dashboardController');
const { auth } = require('../middleware/authMiddleware');

// All roles can view dashboard
router.get('/summary', auth, summary);

module.exports = router;