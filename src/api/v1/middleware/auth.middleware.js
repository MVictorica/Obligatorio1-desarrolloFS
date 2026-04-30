import jwt from 'jsonwebtoken';

export const authMiddleware = (req, res, next) => {
  const error = new Error('Error al autenticar');
  error.status = 401;

  const { headers } = req;
  const auth = headers.authorization;
  if (!auth) return next(error);

  const elementos = auth.split(' ');
  if (elementos[0] !== 'Bearer') return next(error);

  const token = elementos[1];
  if (!token) return next(error);

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return next(error);
  }
};