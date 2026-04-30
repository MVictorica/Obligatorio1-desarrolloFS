import Joi from 'joi';
import mongoIdSchema from './common.schema.js';

export const createCategorySchema = Joi.object({
  name: Joi.string().min(2).required(),
  description: Joi.string().allow('', null),
});

export const updateCategorySchema = createCategorySchema
  .fork(['name'], (s) => s.optional())
  .min(1);

export const categoryIdParamSchema = Joi.object({ id: mongoIdSchema });