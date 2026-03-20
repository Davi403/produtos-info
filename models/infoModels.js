// models/userModel.js 
const pool = require('../db'); 

// 1. GET (Listar todos)
exports.findAll = async () => { 
    const text = 'SELECT id, nome_prod, preco, cat_prod, modelo, fabricante, estoque, locall FROM produtosInfo'; 
    const result = await pool.query(text); 
    return result.rows;  
};


exports.create = async (id, nome_prod, preco, cat_prod, modelo, fabricante, estoque, locall) => { 
    const text = `
        INSERT INTO produtosInfo(id, nome_prod, preco, cat_prod, modelo, fabricante, estoque, locall) 
        VALUES($1, $2, $3, $4, $5, $6, $7, $8) 
        RETURNING *`; 
    const values = [id, nome_prod, preco, cat_prod, modelo, fabricante, estoque, locall];  
    const result = await pool.query(text, values); 
    return result.rows[0]; 
};

exports.update = async (id) => {
    const text = `
        UPDATE produtosInfo
        SET id = $1, nome_prod = $2, preco = $3, cat_prod = $4, modelo = $5, fabricante = $6, estoque = $7, locall = $8 
        WHERE id = $5 
        RETURNING *`;
    const values = [id, nome_prod, preco, cat_prod, modelo, fabricante, estoque, locall];
    const result = await pool.query(text, values);
    return result.rows[0]; 
};


exports.delete = async (id) => {
    const text = 'DELETE FROM produtosInfo WHERE id = $1 RETURNING *';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0]; 
};