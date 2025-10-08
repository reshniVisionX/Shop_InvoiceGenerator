const express = require('express');
const router = express.Router();
const { getProducts,postProducts } = require('../Controller/ProductController');

router.get('/', getProducts);
router.post('/',postProducts);

module.exports = router;
