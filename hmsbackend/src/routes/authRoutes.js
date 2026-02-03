const express = require('express');
const AuthController = require('../controllers/AuthController');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

router.post('/register', AuthController.register);
router.post('/login', AuthController.login);
router.get('/profile', authMiddleware, AuthController.getProfile);
router.get('/', AuthController.getAllUsers);
router.get('/:id', AuthController.getUserById);
router.put('/:id', AuthController.updateUser);
router.delete('/:id', AuthController.deleteUser);

module.exports = router;