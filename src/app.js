import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import productsRoutes from './routes/products.routes.js';
import authRoutes from './routes/auth.routes.js';
import handleError from './utils/handleError.js';


const app = express();


// Middlewares globales
app.use(cors());
app.use(bodyParser.json());


// Rutas
app.use('/api/products', productsRoutes);
app.use('/auth', authRoutes);


// Rutas desconocidas -> 404
app.use((req, res) => {
res.status(404).json({ error: true, message: 'Route not found' });
});


// Middleware de manejo de errores centralizado (opcional)
app.use((err, req, res, next) => {
handleError(res, err);
});


export default app;