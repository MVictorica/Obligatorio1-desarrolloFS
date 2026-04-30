import { Router } from 'express';
import { registerController, loginController, upgradeController } from '../controllers/auth.controller.js';
import { validate } from '../middleware/validate.middleware.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { registerSchema, loginSchema } from '../schemas/auth.schema.js';

const v1AuthRoutes = Router();

v1AuthRoutes.post('/register', validate(registerSchema, 'body'), registerController);
v1AuthRoutes.post('/login', validate(loginSchema, 'body'), loginController);
v1AuthRoutes.patch('/upgrade', authMiddleware, upgradeController);

export default v1AuthRoutes;