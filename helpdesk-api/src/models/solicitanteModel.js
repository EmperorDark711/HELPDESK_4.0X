const db = require('../config/database');

class SolicitanteModel {
    // LISTAR TODOS OS SOLICITANTES
    static async findAll() {
        const [rows] = await db.query('SELECT * FROM solicitantes');
        return rows;
    }
    // BUSCAR SOLICITANTE POR ID
    static async findByID(id) {
        const [rows] = await db.query('SELECT * FROM solicitantes WHERE id = ?',
            [id]);
        return rows[0];
    }
    // BUSCAR SOLICITANTE POR NOME
    static async findByName(nome) {
        const [rows] = await db.query('SELECT * FROM solicitantes WHERE nome = ?',
            [nome]);
        return rows[0];
    }
    // BUSCAR SOLICITANTE POR EMAIL
    static async findByEmail(email) {
        const [rows] = await db.query('SELECT * FROM solicitantes WHERE email = ?',
            [email]);
        return rows[0];
    }
    // CRIAR UM NOVO SOLICITANTE
    static async create(solicitante) {
        const { nome, email, setor } = solicitante;
        const [result] = await db.query('INSERT INTO solicitantes (nome, email, setor) VALUES (?,? ,?)',
            [nome, email, setor]);
        return result.insertId;
    }
    // ATUALIZAR UMA SOLICITANTE EXISTENTE PELO ID
    static async update(id, solicitante) {
        const { nome, email, setor } = solicitante;
        const [result] = await db.query('UPDATE solicitantes SET nome = ?, email = ?, setor = ? WHERE id = ?',
            [nome, email, setor, id]);
        return result.affectedRows;
    }
    // DELETAR UMA SOLICITANTE EXISTENTE PELO ID
    static async delete(id) {
        const [result] = await db.query('DELETE FROM solicitantes WHERE id = ?',
            [id]);
        return result.affectedRows;
    }
}

module.exports = SolicitanteModel;