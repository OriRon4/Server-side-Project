const express = require('express');
const router = express.Router();
const urController = require('../controllers/userRole.controller');
const validateObjectId = require('../middleware/validateObjectId');
const validateUserRole = require('../middleware/validateUserRole');

router.get('/', urController.getAllUserRoles);
router.get('/:id', validateObjectId, urController.getUserRoleById);
router.post('/', validateUserRole, urController.createUserRole);
router.put('/:id', validateObjectId, urController.updateUserRole);
router.delete('/:id', validateObjectId, urController.deleteUserRole);

module.exports = router;
