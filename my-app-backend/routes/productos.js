import express from 'express';
import { getAllProducts, getProductById, createProduct, editProductById, deleteProductById } from '../controllers/productController.js';

const router = express.Router();

router.get('/', getAllProducts);
router.post('/store', createProduct);
router.get('/show/:id', getProductById);
router.put('/update/:id', editProductById);
router.delete('/delete/:id', deleteProductById);

export default router;