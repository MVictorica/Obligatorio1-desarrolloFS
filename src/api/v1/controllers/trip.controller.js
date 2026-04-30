import * as tripService from '../services/trip.service.js';

export const createTripController = async (req, res, next) => {
  try {
    const trip = await tripService.createTrip(req.body, req.user);
    res.status(201).json({ trip });
  } catch (error) {
    next(error);
  }
};

export const getMyTripsController = async (req, res, next) => {
  try {
    const result = await tripService.getTripsByUser(req.user.userId, req.query);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const getAllTripsController = async (req, res, next) => {
  try {
    const result = await tripService.getAllTrips(req.query);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const getTripByIdController = async (req, res, next) => {
  try {
    const trip = await tripService.getTripById(req.params.id);
    res.status(200).json({ trip });
  } catch (error) {
    next(error);
  }
};

export const updateTripController = async (req, res, next) => {
  try {
    const trip = await tripService.updateTrip(req.params.id, req.body, req.user.userId);
    res.status(200).json({ message: 'Trip updated', trip });
  } catch (error) {
    next(error);
  }
};

export const deleteTripController = async (req, res, next) => {
  try {
    await tripService.deleteTrip(req.params.id, req.user.userId);
    res.status(200).json({ message: 'Trip deleted' });
  } catch (error) {
    next(error);
  }
};