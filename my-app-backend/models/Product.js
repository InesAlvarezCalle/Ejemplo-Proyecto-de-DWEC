import { getConnection } from '../db/db.js';

class Product {
    static async findAll() {
        let connection;

        try{
            connection = await getConnection();
            const [rows] = await connection.execute('SELECT * FROM products');
            return rows;
        }catch(error){
            console.error("Error en Product.findAll: ", error);
            throw error;
        }finally{
            if(connection) await connection.end();
        }
    }

    static async findById(id) {
        let connection;

        try{
            connection = await getConnection();
            const [rows] = await connection.execute('SELECT * FROM products WHERE id = ?', 
                [id]);
            return rows[0];
        }catch(error){
            console.error("Error en Product.findById: ", error);
            throw error;
        }finally{
            if(connection) await connection.end();
        }
    }

    static async create({ color, image, quantity, brand, product, details }){
        let connection;

        try{
            connection = await getConnection();

            const query = `
                INSERT INTO products (color, image, quantity, brand, product, details)
                VALUES (?, ?, ?, ?, ?, ?)
            `;
            const [result] = await connection.execute(query, [color, image, quantity, brand, product, details]);
            return { id:result.insertId, color, image, quantity, brand, product, details };
        }catch(error){
            console.error("Error en Product.create", error);
            throw error;
        }finally{
            if (connection) await connection.end();
        }
    }

    static async editProductById( id, { color, image, quantity, brand, product, details }){
        let connection;

        try{
            connection = await getConnection();

            const query = `
                UPDATE products SET color = ?, image = ?, quantity = ?, brand = ?, product = ?, details = ? WHERE id = ?
            `;
            const [result] = await connection.execute(query, [color, image, quantity, brand, product, details, id]);
            return { message: 'Datos actualizados correctamente' };
        }catch(error){
            console.error("Error en Product.editProductById", error);
            throw error;
        }finally{
            if (connection) await connection.end();
        }
    }

    static async deleteProductById(id){
        let connection;

        try{
            connection = await getConnection();

            const query = `
                DELETE FROM products WHERE id = ?
            `;
            const [result] = await connection.execute(query, [id]);
            return { message: 'Datos eliminados correctamente' };
        }catch(error){
            console.error("Error en Product.deleteProductById", error);
            throw error;
        }finally{
            if (connection) await connection.end();
        }
    }
}

export default Product;