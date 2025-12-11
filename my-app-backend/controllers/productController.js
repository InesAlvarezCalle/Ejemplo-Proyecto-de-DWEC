import Product from '../models/Product.js';

export const getAllProducts = async (req, res) => {
    try{
        const productos = await Product.findAll();
        res.status(200).json(productos);
    }catch(error){
        res.status(500).json({ message: "Error al obtener los productos."});
    }
}

export const getProductById = async (req, res) => {
    try{
        const {id} = req.params;
        const product = await Product.findById(id);

        if(!product){
            return res.status(404).json({ message: `Producto con ID ${id} no encontrado.` });
        }
        res.status(200).json(product);
    }catch(error){
        console.error("Error al obtener producto por ID: ", error);
        res.status(500).json({ message: "Error al obtener el producto." });
    }
}

export const createProduct = async (req, res) => {
    try{
        const { color, image, quantity, brand, product, details } = req.body;
        const newProduct = await Product.create({ color, image, quantity, brand, product, details });
        res.status(201).json(newProduct);
    }catch(error){
        res.status(500).json({ message: "Datos de entrada inválidos.", error});
    }
}

export const editProductById = async (req, res) => {
    try{
        const { id } = req.params;
        const { color, image, quantity, brand, product, details } = req.body;
        const editProduct = await Product.editProductById(id, { color, image, quantity, brand, product, details });
        res.status(201).json(editProduct);
    }catch(error){
        res.status(500).json({ message: "Datos de entrada inválidos."});
    }
}

export const deleteProductById = async (req, res) => {
    try{
        const { id } = req.params;
        const deleteProduct = await Product.deleteProductById(id);
        res.status(201).json(deleteProduct);
    }catch(error){
        res.status(500).json({ message: "No se han podido borrar los datos." });
    }
}