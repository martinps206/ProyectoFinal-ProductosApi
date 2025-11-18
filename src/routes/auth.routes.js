// src/routes/auth.routes.js
import { Router } from 'express';
import AuthController from '../controllers/auth.controller.js';

const router = Router();

/**
 * Rutas de autenticación
 * Prefijo: /auth
 */

// Registro de usuario
router.post("/register", AuthController.register);

// Login de usuario
router.post("/login", AuthController.login);

export default router;
