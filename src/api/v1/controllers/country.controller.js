import { getCountryInfo } from '../services/country.service.js';

export const getCountryController = async (req, res, next) => {
  try {
    const { country } = req.params;
    const info = await getCountryInfo(country);
    res.status(200).json({ info });
  } catch (error) {
    next(error);
  }
};