/**
* Servicio de autenticación. Aquí puedes reemplazar la validación simple por una consulta a una colección de usuarios en Firestore.
*/
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';


dotenv.config();


const JWT_SECRET = process.env.JWT_SECRET || 'changeme';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';


// Usuario de ejemplo. En producción, validar contra Firestore o Identity Provider.
const demoUser = {
id: 'user-1',
username: 'admin',
password: 'password123', // nunca guardar passwords en texto plano en producción
role: 'admin',
};


export const validateCredentials = async (username, password) => {
// Simulación de validación. Reemplazar por DB lookup y hash compare (bcrypt).
if (username === demoUser.username && password === demoUser.password) {
// Retornar usuario sin password
const { password: _p, ...rest } = demoUser;
return rest;
}
return null;
};


export const generateToken = (user) => {
const payload = { sub: user.id, username: user.username, role: user.role };
const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
return token;
};