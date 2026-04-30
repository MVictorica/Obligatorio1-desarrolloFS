import * as authService from '../services/auth.service.js';

export const registerController = async (req, res, next) => {
  try {
    const user = await authService.registerUser(req.body);
    res.status(201).json({ user });
  } catch (error) {
    next(error);
  }
};

export const loginController = async (req, res, next) => {
  try {
    const result = await authService.loginUser(req.body);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const upgradeController = async (req, res, next) => {
  try {
    const user = await authService.upgradePlan(req.user.userId);
    res.status(200).json({ message: 'Plan upgraded to premium', user });
  } catch (error) {
    next(error);
  }
};