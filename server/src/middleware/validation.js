const Joi = require('joi');

const fields = {
  title: Joi.string().trim().max(120),
  description: Joi.string().max(1000).allow(''),
  priority: Joi.string().valid('low', 'medium', 'high'),
  status: Joi.string().valid('todo', 'in-progress', 'done'),
  deadline: Joi.date().iso().allow(null)
};

const createSchema = Joi.object({
  ...fields,
  title: fields.title.required()
}).required();

const updateSchema = Joi.object(fields)
  .min(1)
  .required();

const querySchema = Joi.object({
  search: Joi.string().trim().max(120).allow(''),
  priority: fields.priority,
  status: fields.status,
  sort: Joi.string()
    .valid('newest', 'oldest')
    .default('newest')
});

const validate = (schema, source = 'body') =>
  (req, res, next) => {
    const { error, value } = schema.validate(
      req[source],
      { abortEarly: false }
    );

    if (error) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: error.details.map(detail => detail.message)
      });
    }

    req.validated = value;
    next();
  };

module.exports = {
  validate,
  createSchema,
  updateSchema,
  querySchema
};