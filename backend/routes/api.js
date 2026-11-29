const express = require('express');
const router = express.Router();

const { getProducts, getProductById, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { createOrder, getOrders } = require('../controllers/orderController');
const { buildGiftBox } = require('../controllers/giftBoxController');
const { loginAdmin } = require('../controllers/authController');

// Product Routes
router.get('/products', getProducts);
router.get('/products/:id', getProductById);
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

// Order Routes
router.post('/orders', createOrder);
router.get('/orders', getOrders);

// Custom Gift Box Route
router.post('/gift-box', buildGiftBox);

// Admin Auth Route
router.post('/auth/login', loginAdmin);

module.exports = router;
