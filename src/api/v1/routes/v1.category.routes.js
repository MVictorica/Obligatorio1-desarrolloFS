import { Router } from 'express';
import {
  createCategoryController, getCategoriesController, getCategoryByIdController,
  updateCategoryController, deleteCategoryController
} from '../controllers/category.controller.js';
import { validate } from '../middleware/validate.middleware.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import validateRol from '../middleware/roles.middleware.js';
import { createCategorySchema, updateCategorySchema, categoryIdParamSchema } from '../schemas/category.schema.js';
import { ROLE } from '../constants/role.constants.js';

const v1CategoryRoutes = Router();

v1CategoryRoutes.use(authMiddleware);

v1CategoryRoutes.post('/', validateRol(ROLE.ADMIN), validate(createCategorySchema, 'body'), createCategoryController);
v1CategoryRoutes.get('/', getCategoriesController);
v1CategoryRoutes.get('/:id', validate(categoryIdParamSchema, 'params'), getCategoryByIdController);
v1CategoryRoutes.patch('/:id', validateRol(ROLE.ADMIN), validate(categoryIdParamSchema, 'params'), validate(updateCategorySchema, 'body'), updateCategoryController);
v1CategoryRoutes.delete('/:id', validateRol(ROLE.ADMIN), validate(categoryIdParamSchema, 'params'), deleteCategoryController);

export default v1CategoryRoutes;