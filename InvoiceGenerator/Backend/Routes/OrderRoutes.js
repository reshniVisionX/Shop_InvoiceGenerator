const express = require('express');
const router = express.Router();
const { createOrder, getOrders } = require('../Controller/OrderController');

router.post('/', createOrder);   // Create new order
router.get('/', getOrders);      // Get all orders

module.exports = router;
