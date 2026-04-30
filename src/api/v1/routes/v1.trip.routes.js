import { Router } from 'express';
import {
  createTripController, getMyTripsController, getAllTripsController,
  getTripByIdController, updateTripController, deleteTripController
} from '../controllers/trip.controller.js';
import { validate } from '../middleware/validate.middleware.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { createTripSchema, updateTripSchema, tripIdParamSchema } from '../schemas/trip.schema.js';

const v1TripRoutes = Router();

v1TripRoutes.use(authMiddleware);

v1TripRoutes.post('/', validate(createTripSchema, 'body'), createTripController);
v1TripRoutes.get('/', getMyTripsController);
v1TripRoutes.get('/all', getAllTripsController);
v1TripRoutes.get('/:id', validate(tripIdParamSchema, 'params'), getTripByIdController);
v1TripRoutes.patch('/:id', validate(tripIdParamSchema, 'params'), validate(updateTripSchema, 'body'), updateTripController);
v1TripRoutes.delete('/:id', validate(tripIdParamSchema, 'params'), deleteTripController);

export default v1TripRoutes;