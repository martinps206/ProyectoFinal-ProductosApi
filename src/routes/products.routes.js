import { Router } from 'express';
import * as productsController from '../controllers/products.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';


const router = Router();


// GET /api/products - listar todos
router.get('/', productsController.getAll);


// GET /api/products/:id - obtener por id
router.get('/:id', productsController.getById);


// POST /api/products/create - crear producto (protegido)
router.post('/create', authMiddleware, productsController.create);


// DELETE /api/products/:id - eliminar (protegido)
router.delete('/:id', authMiddleware, productsController.remove);


export default router;