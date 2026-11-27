const db = require('../config/database');

class FiltroModel {
    // LISTAMENTO E CONTAGEM DE CHAMADOS EM ABERTO
    static async findAberto() {
        const [rows] = await db.query(`SELECT c.id, c.titulo, c.descricao, c.prioridade, c.status, c.solucao, c.criado_em, s.nome 
                                   AS solicitante, s.setor AS setor, cat.nome 
                                   AS categoria, t.nome AS tecnico 
                                   FROM chamados c 
                                   INNER JOIN solicitantes s ON c.solicitante_id = s.id 
                                   INNER JOIN categorias cat ON c.categoria_id = cat.id 
                                   LEFT JOIN tecnicos t ON c.tecnico_id = t.id 
                                   WHERE c.status = 'ABERTO'`);
        return rows;
    }
    // LISTAMENTO E CONTAGEM DE CHAMADOS EM ATENDIMENTO
    static async findAtendimento() {
        const [rows] = await db.query(`SELECT c.id, c.titulo, c.descricao, c.prioridade, c.status, c.solucao, c.criado_em, s.nome 
                                   AS solicitante, s.setor AS setor, cat.nome 
                                   AS categoria, t.nome AS tecnico 
                                   FROM chamados c 
                                   INNER JOIN solicitantes s ON c.solicitante_id = s.id 
                                   INNER JOIN categorias cat ON c.categoria_id = cat.id 
                                   LEFT JOIN tecnicos t ON c.tecnico_id = t.id 
                                   WHERE c.status = 'EM_ANDAMENTO'`);
        return rows;
    }
    // LISTAMENTO E CONTAGEM DE CHAMADOS CONCLUÍDO
    static async findConcluido() {
        const [rows] = await db.query(`SELECT c.id, c.titulo, c.descricao, c.prioridade, c.status, c.solucao, c.criado_em, s.nome 
                                   AS solicitante, s.setor AS setor, cat.nome 
                                   AS categoria, t.nome AS tecnico 
                                   FROM chamados c 
                                   INNER JOIN solicitantes s ON c.solicitante_id = s.id 
                                   INNER JOIN categorias cat ON c.categoria_id = cat.id 
                                   LEFT JOIN tecnicos t ON c.tecnico_id = t.id 
                                   WHERE c.status = 'CONCLUIDO'`);
        return rows;
    }
    // LISTAMENTO E CONTAGEM DE CHAMADOS COM PRIORIDADE BAIXA
    static async findBaixa() {
        const [rows] = await db.query(`SELECT c.id, c.titulo, c.descricao, c.prioridade, c.status, c.solucao, c.criado_em, s.nome 
                                   AS solicitante, s.setor AS setor, cat.nome 
                                   AS categoria, t.nome AS tecnico 
                                   FROM chamados c 
                                   INNER JOIN solicitantes s ON c.solicitante_id = s.id 
                                   INNER JOIN categorias cat ON c.categoria_id = cat.id 
                                   LEFT JOIN tecnicos t ON c.tecnico_id = t.id 
                                   WHERE c.prioridade = 'BAIXA'`);
        return rows;
    }
    // LISTAMENTO E CONTAGEM DE CHAMADOS COM PRIORIDADE MEDIA
    static async findMedia() {
        const [rows] = await db.query(`SELECT c.id, c.titulo, c.descricao, c.prioridade, c.status, c.solucao, c.criado_em, s.nome 
                                   AS solicitante, s.setor AS setor, cat.nome 
                                   AS categoria, t.nome AS tecnico 
                                   FROM chamados c 
                                   INNER JOIN solicitantes s ON c.solicitante_id = s.id 
                                   INNER JOIN categorias cat ON c.categoria_id = cat.id 
                                   LEFT JOIN tecnicos t ON c.tecnico_id = t.id 
                                   WHERE c.prioridade = 'MEDIA'`);
        return rows;
    }
    // LISTAMENTO E CONTAGEM DE CHAMADOS COM PRIORIDADE ALTA
    static async findAlta() {
        const [rows] = await db.query(`SELECT c.id, c.titulo, c.descricao, c.prioridade, c.status, c.solucao, c.criado_em, s.nome 
                                   AS solicitante, s.setor AS setor, cat.nome 
                                   AS categoria, t.nome AS tecnico 
                                   FROM chamados c 
                                   INNER JOIN solicitantes s ON c.solicitante_id = s.id 
                                   INNER JOIN categorias cat ON c.categoria_id = cat.id 
                                   LEFT JOIN tecnicos t ON c.tecnico_id = t.id 
                                   WHERE c.prioridade = 'ALTA'`);
        return rows;
    }
}

module.exports = FiltroModel;