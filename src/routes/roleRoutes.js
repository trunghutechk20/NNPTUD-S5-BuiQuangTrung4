const express = require('express');
const router = express.Router();
const controller = require('../controllers/roleController');
const { authenticate, authorize } = require('../middlewares/auth');

router.post('/', authenticate, authorize(['ADMIN']), controller.createRole);
router.get('/', authenticate, authorize(['ADMIN','MOD','USER']), controller.getRoles);
router.get('/:id', authenticate, authorize(['ADMIN','MOD','USER']), controller.getRoleById);
router.put('/:id', authenticate, authorize(['ADMIN']), controller.updateRole);
router.delete('/:id', authenticate, authorize(['ADMIN']), controller.softDeleteRole);

module.exports = router;
