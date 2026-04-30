import categoryRepository from '../repositories/category.repository.js';

export const createCategory = async (data) => {
  const exists = await categoryRepository.findByName(data.name);
  if (exists) {
    const error = new Error('La categoría ya existe');
    error.status = 409;
    throw error;
  }
  return await categoryRepository.create(data);
};

export const getCategories = async () => {
  return await categoryRepository.findAll();
};

export const getCategoryById = async (id) => {
  const category = await categoryRepository.findById(id);
  if (!category || !category.isActive) {
    const error = new Error('Categoría no encontrada');
    error.status = 404;
    throw error;
  }
  return category;
};

export const updateCategory = async (id, data) => {
  const category = await categoryRepository.findById(id);
  if (!category) {
    const error = new Error('Categoría no encontrada');
    error.status = 404;
    throw error;
  }
  return await categoryRepository.update(id, data);
};

export const deleteCategory = async (id) => {
  const category = await categoryRepository.findById(id);
  if (!category) {
    const error = new Error('Categoría no encontrada');
    error.status = 404;
    throw error;
  }
  return await categoryRepository.softDelete(id);
};