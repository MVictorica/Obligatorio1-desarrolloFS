import { Router } from 'express';
import { generateDescriptionController, getImageTokenController } from '../controllers/ai.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const v1AiRoutes = Router();

v1AiRoutes.post('/img-token', getImageTokenController);
v1AiRoutes.use(authMiddleware);
v1AiRoutes.post('/generate-description', generateDescriptionController);

export default v1AiRoutes;