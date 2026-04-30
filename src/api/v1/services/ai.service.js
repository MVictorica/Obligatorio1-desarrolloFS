import iaModel from '../config/ia.config.js';

export const generateTripDescription = async (destination, style = 'aventurero') => {
  try {
    const prompt = `Genera una descripción de viaje para el destino "${destination}" con un estilo ${style}. Máximo 3 oraciones.`;
    const result = await iaModel.generateContent(prompt);
    return result.response.text().trim();
  } catch (error) {
    console.error('Error IA:', error);
    // Si la IA falla, la app sigue funcionando
    return null;
  }
};