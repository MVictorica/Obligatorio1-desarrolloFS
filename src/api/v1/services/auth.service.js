import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userRepository from '../repositories/user.repository.js';

export const registerUser = async (data) => {
  const { username, email, password, role } = data;

  const emailExists = await userRepository.findByEmail(email);
  if (emailExists) {
    const error = new Error('El email ya está registrado');
    error.status = 409;
    throw error;
  }

  const usernameExists = await userRepository.findByUsername(username);
  if (usernameExists) {
    const error = new Error('El username ya está registrado');
    error.status = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await userRepository.create({ username, email, password: hashedPassword, role });
  return { id: user._id, username: user.username, email: user.email, role: user.role, plan: user.plan };
};

export const loginUser = async (data) => {
  const { email, password } = data;

  const user = await userRepository.findByEmail(email);
  if (!user) {
    const error = new Error('Hubo un error al loguearte');
    error.status = 401;
    throw error;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    const error = new Error('Hubo un error al loguearte');
    error.status = 401;
    throw error;
  }

  const token = jwt.sign(
    { userId: user._id, username: user.username, email: user.email, role: user.role, plan: user.plan },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );

  return { token, user: { id: user._id, username: user.username, email: user.email, role: user.role, plan: user.plan } };
};

export const upgradePlan = async (userId) => {
  const user = await userRepository.findById(userId);
  if (!user) {
    const error = new Error('Usuario no encontrado');
    error.status = 404;
    throw error;
  }
  if (user.plan !== 'plus') {
    const error = new Error('El usuario ya tiene plan premium');
    error.status = 400;
    throw error;
  }
  const updated = await userRepository.updatePlan(userId, 'premium');
  return { id: updated._id, username: updated.username, plan: updated.plan };
};