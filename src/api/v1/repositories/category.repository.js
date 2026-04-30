import Category from '../models/mongo/category.mongo.model.js';

const categoryRepository = {
  create: (data) => Category.create(data),
  findAll: () => Category.find({ isActive: true }),
  findById: (id) => Category.findById(id),
  findByName: (name) => Category.findOne({ name }),
  update: (id, data) => Category.findByIdAndUpdate(id, data, { returnDocument: 'after' }),
  softDelete: (id) => Category.findByIdAndUpdate(id, { isActive: false }, { returnDocument: 'after' }),
};

export default categoryRepository;