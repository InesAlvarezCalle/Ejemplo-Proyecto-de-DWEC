import dotenv from 'dotenv';
import express from 'express';
import productsRoutes from './routes/productos.js';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());
app.use('/products', productsRoutes);

app.get('/', (req, res) => {
    res.send('API de Productos funcionando.');
});

app.listen(PORT, () => {
    console.log(`Servidor Express escuchando en http://localhost:${PORT}`);
})