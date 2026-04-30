import tripRepository from '../repositories/trip.repository.js';

const PLUS_LIMIT = 4;

export const createTrip = async (data, user) => {
  if (user.plan === 'plus') {
    const count = await tripRepository.countByUser(user.userId);
    if (count >= PLUS_LIMIT) {
      const error = new Error(`El plan plus tiene un límite de ${PLUS_LIMIT} viajes. Actualizá a premium para viajes ilimitados.`);
      error.status = 403;
      throw error;
    }
  }
  return await tripRepository.create({ ...data, user: user.userId });
};

export const getTripsByUser = async (userId, query) => {
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const filters = {};
  if (query.category) filters.category = query.category;
  if (query.destination) filters.destination = new RegExp(query.destination, 'i');

  const trips = await tripRepository.findByUser(userId, filters, page, limit);
  const total = await tripRepository.countByUser(userId);
  return { trips, total, page, limit, totalPages: Math.ceil(total / limit) };
};

export const getAllTrips = async (query) => {
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const filters = {};
  if (query.category) filters.category = query.category;
  if (query.destination) filters.destination = new RegExp(query.destination, 'i');

  const trips = await tripRepository.findAll(filters, page, limit);
  const total = await tripRepository.countAll(filters);
  return { trips, total, page, limit, totalPages: Math.ceil(total / limit) };
};

export const getTripById = async (id) => {
  const trip = await tripRepository.findById(id);
  if (!trip || !trip.isActive) {
    const error = new Error('Viaje no encontrado');
    error.status = 404;
    throw error;
  }
  return trip;
};

export const updateTrip = async (id, data, userId) => {
  const trip = await tripRepository.findById(id);
  if (!trip) {
    const error = new Error('Viaje no encontrado');
    error.status = 404;
    throw error;
  }
  if (trip.user._id.toString() !== userId.toString()) {
    const error = new Error('No autorizado');
    error.status = 403;
    throw error;
  }
  return await tripRepository.update(id, data);
};

export const deleteTrip = async (id, userId) => {
  const trip = await tripRepository.findById(id);
  if (!trip) {
    const error = new Error('Viaje no encontrado');
    error.status = 404;
    throw error;
  }
  if (trip.user._id.toString() !== userId.toString()) {
    const error = new Error('No autorizado');
    error.status = 403;
    throw error;
  }
  return await tripRepository.softDelete(id);
};