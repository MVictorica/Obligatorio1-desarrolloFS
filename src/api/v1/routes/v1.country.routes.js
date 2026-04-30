import { Router } from 'express';
import { getCountryController } from '../controllers/country.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const v1CountryRoutes = Router();

v1CountryRoutes.use(authMiddleware);
v1CountryRoutes.get('/:country', getCountryController);

export default v1CountryRoutes;