const router = require('express').Router();
const { register, login, getUsers } = require('../controllers/userController');
const { auth } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.post('/register', register);
router.post('/login', login);
router.get('/', auth, authorize('admin'), getUsers);

module.exports = router;