const express = require('express');
const router = express.Router();
const controller = require('../controllers/categoryController');
const { authenticate, authorize } = require('../middlewares/auth');

// View: USER, MOD, ADMIN
router.get('/', authenticate, authorize(['USER','MOD','ADMIN']), controller.getCategories);
router.get('/:id', authenticate, authorize(['USER','MOD','ADMIN']), controller.getCategoryById);

// Create/Update: MOD, ADMIN
router.post('/', authenticate, authorize(['MOD','ADMIN']), controller.createCategory);
router.put('/:id', authenticate, authorize(['MOD','ADMIN']), controller.updateCategory);

// Delete: ADMIN only
router.delete('/:id', authenticate, authorize(['ADMIN']), controller.softDeleteCategory);

module.exports = router;
