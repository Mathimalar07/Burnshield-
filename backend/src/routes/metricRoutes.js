const express = require('express');
const { trackMetrics, getDashboardData } = require('../controllers/metricController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/track', protect, trackMetrics);
router.get('/dashboard', protect, getDashboardData);

module.exports = router;
