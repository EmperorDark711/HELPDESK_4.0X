const db = require('../config/database');

class ChamadoModel {
    // LISTAR TODOS OS CHAMADOS
    static async findAll(filtros = {}) {
        let sql = `
    SELECT c.id, c.titulo, c.descricao, c.prioridade, c.status, c.solucao, c.criado_em, 
           s.nome AS solicitante, s.setor AS setor, cat.nome AS categoria, t.nome AS tecnico 
    FROM chamados c 
    INNER JOIN solicitantes s ON c.solicitante_id = s.id 
    INNER JOIN categorias cat ON c.categoria_id = cat.id 
    LEFT JOIN tecnicos t ON c.tecnico_id = t.id
    WHERE 1=1
  `;
        const params = [];

        if (filtros.status) {
            sql += ' AND c.status = ?';
            params.push(filtros.status);
        }

        if (filtros.prioridade) {
            sql += ' AND c.prioridade = ?';
            params.push(filtros.prioridade);
        }

        const [rows] = await db.query(sql, params);
        return rows;
    }
    // BUSCAR CHAMADO POR ID
    static async findByID(id) {
        const [rows] = await db.query('SELECT c.id, c.titulo, c.descricao, c.prioridade, c.status, c.solucao, c.criado_em, s.nome AS solicitante, s.setor AS setor, cat.nome AS categoria, t.nome AS tecnico FROM chamados c INNER JOIN solicitantes s ON c.solicitante_id = s.id INNER JOIN categorias cat ON c.categoria_id = cat.id LEFT JOIN tecnicos t ON c.tecnico_id = t.id WHERE c.id = ?',
            [id]);
        return rows[0];
    }
    // QUANTIFICAR CHAMADOS PELO STATUS
    static async countByStatus() {
        const [rows] = await db.query(
            'SELECT status, COUNT(*) AS total FROM chamados GROUP BY status'
        );
        return rows;
    }
    // QUANTIFICAR CHAMADOS PELA PRIORIDADE
    static async countByPriority() {
        const [rows] = await db.query(
            'SELECT prioridade, COUNT(*) AS total FROM chamados GROUP BY prioridade'
        );
        return rows;
    }
    // CRIAR UM NOVO CHAMADO
    static async create(chamado) {
        const { titulo, descricao, prioridade, status, solicitante_id, categoria_id } = chamado;
        const [result] = await db.query('INSERT INTO chamados (titulo, descricao, prioridade, status, solicitante_id, categoria_id) VALUES (?, ?, ?, ?, ?, ?)',
            [titulo, descricao, prioridade, 'ABERTO', solicitante_id, categoria_id]);
        return result.insertId;
    }
    // ATUALIZAR UMA CHAMADO EXISTENTE PELO ID
    static async update(id, chamado) {
        const { titulo, descricao, prioridade, status, solucao, solicitante_id, categoria_id, tecnico_id } = chamado;
        const [result] = await db.query('UPDATE chamados SET titulo = ?, descricao = ?, prioridade = ?, status = ?, solucao = ?, solicitante_id = ?, categoria_id = ?, tecnico_id = ? WHERE id = ?',
            [titulo, descricao, prioridade, status, solucao || null, solicitante_id, categoria_id, tecnico_id || null, id]);
        return result.affectedRows;
    }
    // DELETAR UMA CHAMADO EXISTENTE PELO ID
    static async delete(id) {
        const [result] = await db.query('DELETE FROM chamados WHERE id = ?',
            [id]);
        return result.affectedRows;
    }
}

module.exports = ChamadoModel;