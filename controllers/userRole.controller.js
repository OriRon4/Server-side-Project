const UserRole = require('../models/userRole.model');
const User = require('../models/user.model');
const Role = require('../models/role.model');
const validateUserRole = require('../middleware/validateUserRole');

exports.getAllUserRoles = async (req, res) => {
  try {
    const urs = await UserRole.find().populate('userId', '-password').populate('roleId');
    res.json(urs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getUserRoleById = async (req, res) => {
  try {
    const ur = await UserRole.findById(req.params.id).populate('userId', '-password').populate('roleId');
    if (!ur) return res.status(404).json({ message: 'UserRole not found' });
    res.json(ur);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createUserRole = async (req, res) => {
  try {
    const { userId, roleId } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(400).json({ message: 'User does not exist' });

    const role = await Role.findById(roleId);
    if (!role) return res.status(400).json({ message: 'Role does not exist' });

    const exists = await UserRole.findOne({ userId, roleId });
    if (exists) return res.status(400).json({ message: 'This role is already assigned to the user' });

    const ur = new UserRole({ userId, roleId });
    await ur.save();
    const out = await UserRole.findById(ur._id).populate('userId', '-password').populate('roleId');

    res.status(201).json(out);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateUserRole = async (req, res) => {
  try {
    const updates = { ...req.body };

    // validate partial update body
    const vErr = validateUserRole.validateUpdateUserRole(req.body);
    if (vErr) return res.status(400).json({ message: vErr.message });

    if (updates.userId) {
      const user = await User.findById(updates.userId);
      if (!user) return res.status(400).json({ message: 'User does not exist' });
    }
    if (updates.roleId) {
      const role = await Role.findById(updates.roleId);
      if (!role) return res.status(400).json({ message: 'Role does not exist' });
    }

    const ur = await UserRole.findByIdAndUpdate(req.params.id, updates, { new: true }).populate('userId', '-password').populate('roleId');
    if (!ur) return res.status(404).json({ message: 'UserRole not found' });

    res.json(ur);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteUserRole = async (req, res) => {
  try {
    const ur = await UserRole.findByIdAndDelete(req.params.id);
    if (!ur) return res.status(404).json({ message: 'UserRole not found' });
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
