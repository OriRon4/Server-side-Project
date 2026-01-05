const Joi = require('joi');

const createUserSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  tel: Joi.string().min(6).max(20).required()
});

const updateUserSchema = Joi.object({
  name: Joi.string().min(2).max(100),
  email: Joi.string().email(),
  password: Joi.string().min(6),
  tel: Joi.string().min(6).max(20)
}).min(1);

// default export used as middleware for create (keeps existing require usage)
const validateUser = (req, res, next) => {
  const { error } = createUserSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  next();
};

// attach helper to validate partial updates from controllers
validateUser.validateUpdateUser = (body) => {
  const { error } = updateUserSchema.validate(body);
  return error ? { message: error.details[0].message } : null;
};

module.exports = validateUser;