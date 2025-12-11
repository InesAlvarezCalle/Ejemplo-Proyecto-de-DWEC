import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.resolve(__dirname, '..', '.env');

dotenv.config({ path: envPath });

async function getConnection() {
    const dbConfig = {
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_DATABASE,
    };

    if (!dbConfig.user || !dbConfig.password || !dbConfig.host) {
        console.error("ERROR CRÍTICO: Credenciales de DB incompletas o vacías.");
        console.log("Valores leídos:", dbConfig);
        throw new Error('Variables de entorno de DB no cargadas correctamente.');
    }

    try {
        const connection = await mysql.createConnection(dbConfig);
        return connection;
    } catch (error) {
        console.error('Error al crear la conexión a la base de datos.', error.message);
        throw new Error('No se pudo establecer la conexión');
    }
}

export { getConnection };