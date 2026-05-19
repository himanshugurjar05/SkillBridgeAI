const express = require('express');
const { generateTimetable, getStats } = require('../controllers/plannerController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/generate', protect, generateTimetable);
router.get('/stats/:userId', protect, getStats);

module.exports = router;
