// src/controllers/auth.controller.js

import * as AuthService from '../services/auth.service.js';
import handleError from '../utils/handleError.js';

/**
 * Controlador de autenticación.
 * Maneja el registro y login de usuarios.
 */
class AuthController {
  /**
   * Registro de usuario
   * POST /auth/register
   */
  static async register(req, res) {
    try {
      const { email, password } = req.body;

      const result = await AuthService.register(email, password);

      return res.status(201).json({
        message: "Usuario registrado exitosamente",
        user: result,
      });
    } catch (error) {
      return handleError(res, error, "AuthController.register");
    }
  }

  /**
   * Login de usuario
   * POST /auth/login
   */
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      const loginResponse = await AuthService.login(email, password);

      return res.status(200).json({
        message: "Inicio de sesión exitoso",
        token: loginResponse.token,
        user: loginResponse.user,
      });
    } catch (error) {
      return handleError(res, error, "AuthController.login");
    }
  }
}

export default AuthController;
