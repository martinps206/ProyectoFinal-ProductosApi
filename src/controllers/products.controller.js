/**
* Controllers: reciben req/res y llaman a los services. Manejan respuestas HTTP.
*/
import * as productsService from '../services/products.service.js';


export const getAll = async (req, res, next) => {
try {
const products = await productsService.listProducts();
res.json({ error: false, data: products });
} catch (err) {
next(err);
}
};


export const getById = async (req, res, next) => {
try {
const { id } = req.params;
const product = await productsService.getProduct(id);
if (!product) return res.status(404).json({ error: true, message: 'Product not found' });
res.json({ error: false, data: product });
} catch (err) {
next(err);
}
};


export const create = async (req, res, next) => {
try {
const payload = req.body;
const newProduct = await productsService.createNewProduct(payload);
res.status(201).json({ error: false, data: newProduct });
} catch (err) {
next(err);
}
};


export const remove = async (req, res, next) => {
try {
const { id } = req.params;
const deleted = await productsService.removeProduct(id);
if (!deleted) return res.status(404).json({ error: true, message: 'Product not found' });
res.json({ error: false, message: 'Product deleted' });
} catch (err) {
next(err);
}
};