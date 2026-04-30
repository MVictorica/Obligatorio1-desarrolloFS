import Joi from 'joi';
import mongoIdSchema from './common.schema.js';

export const createTripSchema = Joi.object({
  title: Joi.string().min(3).required(),
  description: Joi.string().allow('', null),
  destination: Joi.string().required(),
  startDate: Joi.date().allow(null, ''),
  endDate: Joi.date().allow(null, ''),
  imageUrl: Joi.string().uri().allow('', null),
  category: mongoIdSchema,
});

export const updateTripSchema = createTripSchema
  .fork(['title', 'destination', 'category'], (s) => s.optional())
  .min(1);

export const tripIdParamSchema = Joi.object({ id: mongoIdSchema });