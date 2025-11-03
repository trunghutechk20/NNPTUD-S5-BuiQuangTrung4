const express = require('express');
const router = express.Router();
const controller = require('../controllers/productController');
const { authenticate, authorize } = require('../middlewares/auth');

// View: USER, MOD, ADMIN
router.get('/', authenticate, authorize(['USER','MOD','ADMIN']), controller.getProducts);
router.get('/:id', authenticate, authorize(['USER','MOD','ADMIN']), controller.getProductById);

// Create/Update: MOD, ADMIN
router.post('/', authenticate, authorize(['MOD','ADMIN']), controller.createProduct);
router.put('/:id', authenticate, authorize(['MOD','ADMIN']), controller.updateProduct);

// Delete: ADMIN only
router.delete('/:id', authenticate, authorize(['ADMIN']), controller.softDeleteProduct);

module.exports = router;
