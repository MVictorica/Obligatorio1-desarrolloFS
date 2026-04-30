import Trip from '../models/mongo/trip.mongo.model.js';

const tripRepository = {
  create: (data) => Trip.create(data),
  findById: (id) => Trip.findById(id).populate('category', 'name').populate('user', 'username email'),
  findByUser: (userId, filters, page, limit) => {
    const query = { user: userId, isActive: true, ...filters };
    return Trip.find(query)
      .populate('category', 'name')
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });
  },
  countByUser: (userId) => Trip.countDocuments({ user: userId, isActive: true }),
  findAll: (filters, page, limit) => {
    const query = { isActive: true, ...filters };
    return Trip.find(query)
      .populate('category', 'name')
      .populate('user', 'username')
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });
  },
  countAll: (filters) => Trip.countDocuments({ isActive: true, ...filters }),
  update: (id, data) => Trip.findByIdAndUpdate(id, data, { returnDocument: 'after' }),
  softDelete: (id) => Trip.findByIdAndUpdate(id, { isActive: false }, { returnDocument: 'after' }),
};

export default tripRepository;