// src/utils/handleError.js

/**
 * Maneja errores de forma unificada en toda la aplicación.
 * Envía respuestas claras y con códigos HTTP correctos.
 *
 * @param {Response} res - Objeto de respuesta de Express
 * @param {Error | Object} error - Error capturado
 * @param {String} context - Nombre del módulo o función donde ocurrió el error
 */

function handleError(res, error, context = "Unknown context") {
  console.error(`❌ [ERROR] [${context}]`, error);

  // Error personalizado con código
  if (error.statusCode) {
    return res.status(error.statusCode).json({
      error: error.message || "Ha ocurrido un error",
      context,
    });
  }

  // Errores de Firebase
  if (error.code && error.code.startsWith("firestore")) {
    return res.status(500).json({
      error: "Error al conectarse a Firestore",
      details: error.message,
      context,
    });
  }

  // Error de autenticación
  if (error.name === "JsonWebTokenError") {
    return res.status(403).json({
      error: "Token inválido",
      context,
    });
  }

  if (error.name === "TokenExpiredError") {
    return res.status(401).json({
      error: "Token expirado",
      context,
    });
  }

  // Validaciones de usuario o datos del body
  if (error.name === "ValidationError") {
    return res.status(400).json({
      error: error.message,
      context,
    });
  }

  // Error genérico (fallback)
  return res.status(500).json({
    error: "Error interno del servidor",
    details: error.message,
    context,
  });
}

export default handleError;
