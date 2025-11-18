/**
* Model layer: encapsula interacción con Firestore para la colección 'products'
* Recomendación: en proyectos grandes, usar repositorios con pruebas unitarias.
*/
import db from '../config/firebase.js';


const COLLECTION = 'products';


export const getAllProducts = async () => {
const snapshot = await db.collection(COLLECTION).get();
const products = [];
snapshot.forEach(doc => {
products.push({ id: doc.id, ...doc.data() });
});
return products;
};


export const getProductById = async (id) => {
const doc = await db.collection(COLLECTION).doc(id).get();
if (!doc.exists) return null;
return { id: doc.id, ...doc.data() };
};


export const createProduct = async (product) => {
// product: { name, price, description, stock }
const ref = await db.collection(COLLECTION).add(product);
const created = await ref.get();
return { id: ref.id, ...created.data() };
};


export const deleteProductById = async (id) => {
const docRef = db.collection(COLLECTION).doc(id);
const doc = await docRef.get();
if (!doc.exists) return false;
await docRef.delete();
return true;
};