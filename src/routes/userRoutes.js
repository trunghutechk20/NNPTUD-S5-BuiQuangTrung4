const express = require('express');
const router = express.Router();
const controller = require('../controllers/userController');
const { authenticate, authorize } = require('../middlewares/auth');

// For user routes we allow open create, but protect others
router.post('/', controller.createUser);
router.get('/', authenticate, authorize(['ADMIN','MOD','USER']), controller.getUsers);
router.get('/username/:username', authenticate, authorize(['ADMIN','MOD','USER']), controller.getUserByUsername);
router.get('/:id', authenticate, authorize(['ADMIN','MOD','USER']), controller.getUserById);
router.put('/:id', authenticate, authorize(['ADMIN','MOD']), controller.updateUser);
router.delete('/:id', authenticate, authorize(['ADMIN']), controller.softDeleteUser);
router.post('/activate', controller.activateUser);

module.exports = router;
