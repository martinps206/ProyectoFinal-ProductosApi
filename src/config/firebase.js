/*
Usamos firebase-admin para conectarnos a Firestore.
Recomendación: en producción usar GOOGLE_APPLICATION_CREDENTIALS o Secret Manager.
*/
import admin from 'firebase-admin';
import dotenv from 'dotenv';


dotenv.config();


// Si se provee la ruta a un JSON con las credenciales, admin.initializeApp() lo detectará por GOOGLE_APPLICATION_CREDENTIALS
// Aquí inicializamos con las variables del .env para entornos donde no se puede montar el JSON.


const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
let privateKey = process.env.FIREBASE_PRIVATE_KEY;


if (privateKey) {
	// some env parsers escape newlines; restauramos los saltos de línea
	// reemplazar las secuencias "\\n" por saltos de línea reales
	privateKey = privateKey.replace(/\\n/g, '\n');
}


try {
if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
admin.initializeApp();
} else if (projectId && clientEmail && privateKey) {
admin.initializeApp({
credential: admin.credential.cert({
projectId,
clientEmail,
privateKey,
}),
});
} else {
// Intentar inicializar con variables de entorno de entorno (si corriendo en GCP o similar)
admin.initializeApp();
}
} catch (err) {
console.error('Firebase admin initialization error', err.message);
// No lanzamos aquí para que app pueda arrancar y mostrar errores controlados en requests
}

// Intentar obtener instancia de Firestore sólo si Firebase se inicializó correctamente
let db = null;
try {
	// Si no hay apps inicializadas, admin.firestore() lanzará
	if (admin.apps && admin.apps.length > 0) {
		db = admin.firestore();
	}
} catch (err) {
	console.warn('Firestore no inicializado:', err.message);
	db = null;
}

export default db;