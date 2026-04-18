const express = require('express');
const { registerUser, loginUser, updatePreferences } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.put('/preferences', protect, updatePreferences);

module.exports = router;
