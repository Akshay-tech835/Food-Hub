// routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const { previewOrder, placeOrder } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

router.post('/preview', protect, previewOrder);
router.post('/place', protect, placeOrder);

module.exports = router;
