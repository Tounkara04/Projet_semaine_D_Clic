const Joi = require('joi');

module.exports = Joi.object({
  title: Joi.string().required(),
  author: Joi.string().required(),
  summary: Joi.string().optional(),
  coverImage: Joi.string().optional()
});
