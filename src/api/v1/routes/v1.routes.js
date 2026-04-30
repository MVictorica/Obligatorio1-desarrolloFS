import { Router } from 'express';
import authRoutes from './v1.auth.routes.js';
import tripRoutes from './v1.trip.routes.js';
import categoryRoutes from './v1.category.routes.js';
import aiRoutes from './v1.ai.routes.js';
import countryRoutes from './v1.country.routes.js';

const v1Routes = Router();

v1Routes.use('/auth', authRoutes);
v1Routes.use('/trips', tripRoutes);
v1Routes.use('/categories', categoryRoutes);
v1Routes.use('/ai', aiRoutes);
v1Routes.use('/countries', countryRoutes);

export default v1Routes;