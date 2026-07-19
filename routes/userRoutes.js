const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, UserController.getAllUsers);
router.get('/:id', protect, UserController.getUserById);
router.put('/:id', protect, UserController.updateUser);
router.delete('/:id', protect, UserController.deleteUser);

module.exports = router;
