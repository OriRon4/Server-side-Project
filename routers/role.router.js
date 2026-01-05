const express = require('express');
const router = express.Router();
const roleController = require('../controllers/role.controller');
const validateObjectId = require('../middleware/validateObjectId');
const validateRole = require('../middleware/validateRole');

router.get('/', roleController.getAllRoles);
router.get('/:id', validateObjectId, roleController.getRoleById);
router.post('/', validateRole, roleController.createRole);
router.put('/:id', validateObjectId, validateRole, roleController.updateRole);
router.delete('/:id', validateObjectId, roleController.deleteRole);

module.exports = router;
