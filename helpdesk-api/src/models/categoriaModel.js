const db = require('../config/database');

class CategoriaModel {
    // LISTAR TODAS AS CATEGORIAS
    static async findAll() {
        const [rows] = await db.query('SELECT * FROM categorias');
        return rows;
    }
    // BUSCAR CATEGORIA POR ID
    static async findByID(id) {
        const [rows] = await db.query('SELECT * FROM categorias WHERE id = ?',
            [id]);
        return rows[0];
    }
    // BUSCAR CATEGORIA POR NOME
    static async findByName(nome) {
        const [rows] = await db.query('SELECT * FROM categorias WHERE nome = ?',
            [nome]);
        return rows[0];
    }
    // CRIAR UMA NOVA CATEGORIA
    static async create(categoria) {
        const { nome, descricao } = categoria;
        const [result] = await db.query('INSERT INTO categorias (nome, descricao) VALUES (?,?)',
            [nome, descricao]);
        return result.insertId;
    }
    // ATUALIZAR UMA CATEGORIA EXISTENTE PELO ID
    static async update(id, categoria) {
        const { nome, descricao } = categoria;
        const [result] = await db.query('UPDATE categorias SET nome = ?, descricao = ? WHERE id = ?',
            [nome, descricao, id]);
        return result.affectedRows;
    }
    // DELETAR UMA CATEGORIA EXISTENTE PELO ID
    static async delete(id) {
        const [result] = await db.query('DELETE FROM categorias WHERE id = ?',
            [id]);
        return result.affectedRows;
    }
}

module.exports = CategoriaModel;