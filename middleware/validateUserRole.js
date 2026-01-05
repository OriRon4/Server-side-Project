const Joi = require('joi');

const createUserRoleSchema = Joi.object({
  userId: Joi.string().required(),
  roleId: Joi.string().required()
});

const updateUserRoleSchema = Joi.object({
  userId: Joi.string(),
  roleId: Joi.string()
}).min(1);

const validateUserRole = (req, res, next) => {
  const { error } = createUserRoleSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  next();
};

validateUserRole.validateUpdateUserRole = (body) => {
  const { error } = updateUserRoleSchema.validate(body);
  return error ? { message: error.details[0].message } : null;
};

module.exports = validateUserRole;