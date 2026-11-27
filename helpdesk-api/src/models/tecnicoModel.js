const db = require('../config/database');

class TecnicoModel {
    // LISTAR TODOS OS TÉCNICOS
    static async findAll() {
        const [rows] = await db.query('SELECT * FROM tecnicos');
        return rows;
    }
    // BUSCAR TÉCNICO POR ID
    static async findByID(id) {
        const [rows] = await db.query('SELECT * FROM tecnicos WHERE id = ?',
            [id]);
        return rows[0];
    }
    // BUSCAR TÉCNICO POR NOME
    static async findByName(nome) {
        const [rows] = await db.query('SELECT * FROM tecnicos WHERE nome = ?',
            [nome]);
        return rows[0];
    }
    // BUSCAR TÉCNICO POR EMAIL
    static async findByEmail(email) {
        const [rows] = await db.query('SELECT * FROM tecnicos WHERE email = ?',
            [email]);
        return rows[0];
    }
    // CRIAR UM NOVO TÉCNICO
    static async create(tecnico) {
        const { nome, email } = tecnico;
        const [result] = await db.query('INSERT INTO tecnicos (nome, email) VALUES (?,?)',
            [nome, email]);
        return result.insertId;
    }
    // ATUALIZAR UMA TÉCNICO EXISTENTE PELO ID
    static async update(id, tecnico) {
        const { nome, email } = tecnico;
        const [result] = await db.query('UPDATE tecnicos SET nome = ?, email = ? WHERE id = ?',
            [nome, email, id]);
        return result.affectedRows;
    }
    // DELETAR UMA TÉCNICO EXISTENTE PELO ID
    static async delete(id) {
        const [result] = await db.query('DELETE FROM tecnicos WHERE id = ?',
            [id]);
        return result.affectedRows;
    }
}

module.exports = TecnicoModel;