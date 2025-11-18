// src/middlewares/auth.middleware.js (ES Module)
import jwt from 'jsonwebtoken';

/**
 * Middleware de autenticación
 * Valida el token JWT enviado en el header Authorization: Bearer <token>
 */
export default function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
      return res.status(401).json({
        error: 'No se proporcionó un token de autenticación',
      });
    }

    // El formato debe ser: "Bearer token..."
    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        error: 'Formato de token inválido. Use: Bearer <token>',
      });
    }

    // Verificación del token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Guardamos la data del usuario en la request
    req.user = decoded;

    next();
  } catch (error) {
    console.error('Error de autenticación:', error);

    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        error: 'El token ha expirado',
      });
    }

    if (error.name === 'JsonWebTokenError') {
      return res.status(403).json({
        error: 'Token inválido',
      });
    }

    return res.status(500).json({
      error: 'Error interno al validar el token',
    });
  }
}
