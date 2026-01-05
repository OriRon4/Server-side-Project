const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const validateObjectId = require('../middleware/validateObjectId');
const validateUser = require('../middleware/validateUser');

router.get('/', userController.getAllUsers);
router.get('/:id', validateObjectId, userController.getUserById);
router.post('/', validateUser, userController.createUser);
router.put('/:id', validateObjectId, userController.updateUser);
router.delete('/:id', validateObjectId, userController.deleteUser);

module.exports = router;
