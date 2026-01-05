const Joi = require('joi');

const schema = Joi.object({
  roleName: Joi.string().min(2).max(100).required()
});

module.exports = (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  next();
};