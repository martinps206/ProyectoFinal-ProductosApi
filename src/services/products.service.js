/**
* Services: encapsulan la lógica de negocio y orquestan llamadas a modelos.
* Aquí es donde añadirías validaciones más complejas, reglas de negocio, etc.
*/
import * as productModel from '../models/product.model.js';


export const listProducts = async () => {
return await productModel.getAllProducts();
};


export const getProduct = async (id) => {
return await productModel.getProductById(id);
};


export const createNewProduct = async (payload) => {
// Validación básica (aumentar con joi/express-validator si es necesario)
if (!payload || !payload.name || typeof payload.price !== 'number') {
const err = new Error('Invalid product payload. Required: name (string), price (number)');
err.status = 400;
throw err;
}
return await productModel.createProduct(payload);
};


export const removeProduct = async (id) => {
return await productModel.deleteProductById(id);
};