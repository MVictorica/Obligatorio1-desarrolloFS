import User from '../models/mongo/user.mongo.model.js';

const userRepository = {
  findByEmail: (email) => User.findOne({ email }),
  findByUsername: (username) => User.findOne({ username }),
  findById: (id) => User.findById(id),
  create: (data) => User.create(data),
  updatePlan: (id, plan) => User.findByIdAndUpdate(id, { plan }, { returnDocument: 'after' }),
};

export default userRepository;