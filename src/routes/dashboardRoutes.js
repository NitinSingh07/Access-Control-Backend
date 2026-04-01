const express = require('express');
const { getSummary } = require('../controllers/dashboardController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/summary', protect, authorize('admin', 'analyst', 'viewer'), getSummary);

module.exports = router;
