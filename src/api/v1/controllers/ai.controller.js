import { generateTripDescription } from '../services/ai.service.js';
import { handleUpload } from '@vercel/blob/client';

export const generateDescriptionController = async (req, res, next) => {
  try {
    const { destination, style } = req.body;
    if (!destination) {
      const error = new Error('El campo destination es obligatorio');
      error.status = 400;
      return next(error);
    }

    const description = await generateTripDescription(destination, style);

    if (!description) {
      return res.status(200).json({
        success: false,
        message: 'IA temporalmente no disponible',
        description: null,
      });
    }

    return res.status(200).json({ success: true, description });
  } catch (error) {
    next(error);
  }
};

export const getImageTokenController = async (req, res) => {
  try {
    const body = req.body;
    const jsonResponse = await handleUpload({
      body,
      request: req,
      async onBeforeGenerateToken(pathname) {
        if (!pathname) throw new Error('Pathname inválido');
        return {
          allowedContentTypes: ['image/jpeg', 'image/png', 'image/webp'],
          addRandomSuffix: true,
          tokenPayload: JSON.stringify({
            folder: 'trips',
            uploadedAt: new Date().toISOString(),
          }),
        };
      },
      async onUploadCompleted({ blob }) {
        console.log('Upload completado:', blob.url);
      },
    });
    return res.status(200).json(jsonResponse);
  } catch (error) {
    return res.status(400).json({ ok: false, error: error.message });
  }
};