const ChamadoModel = require("../models/chamadoModel");
const SolicitanteModel = require("../models/solicitanteModel");
const CategoriaModel = require("../models/categoriaModel");
const TecnicoModel = require("../models/tecnicoModel");
const PRIORIDADES_VALIDAS = ["BAIXA", "MEDIA", "ALTA"];
const STATUS_VALIDOS = ["ABERTO", "EM_ATENDIMENTO", "CONCLUIDO"];

class ChamadoService {
    // BUSCA TODOS OS CHAMADOS CADASTRADOS
    static async getAllChamados(filtros) {
        return await ChamadoModel.findAll(filtros);
    }
    // BUSCA UM CHAMADO CADASTRADO
    static async getChamadoById(id) {
        const chamado = await ChamadoModel.findByID(id);
        if (!chamado) {
            throw new Error("Chamado não encontrado.");
        }
        return chamado;
    }
    // FILTRAR QUANTIDADES DE CHAMADOS PELO STATUS
    static async getQuantidadePorStatus() {
        return await ChamadoModel.countByStatus();
    }
    // FILTRAR QUANTIDADES DE CHAMADOS PELA PRIORIDADE
    static async getQuantidadePorPrioridade() {
        return await ChamadoModel.countByPriority();
    }
    // CRIAR UM NOVO CHAMADO
    static async createChamado(chamado) {
        if (
            !chamado.titulo || chamado.titulo.trim() === "" ||
            !chamado.descricao || chamado.descricao.trim() === "" ||
            !chamado.prioridade ||
            !chamado.solicitante_id ||
            !chamado.categoria_id
        ) {
            throw new Error("Os campos titulo, descricao, prioridade, solicitante_id e categoria_id são obrigatórios.");
        }
        if (!PRIORIDADES_VALIDAS.includes(chamado.prioridade)) {
            throw new Error("Prioridade inválida. Use BAIXA, MEDIA ou ALTA.");
        }
        const solicitante = await SolicitanteModel.findByID(chamado.solicitante_id);
        if (!solicitante) {
            throw new Error("Solicitante não encontrado.");
        }
        const categoria = await CategoriaModel.findByID(chamado.categoria_id);
        if (!categoria) {
            throw new Error("Categoria não encontrada.");
        }
        return await ChamadoModel.create(chamado);
    }
    // ATUALIZAR UM CHAMADO EXISTENTE PELO ID
    static async updateChamado(id, chamado) {
        if (!PRIORIDADES_VALIDAS.includes(chamado.prioridade)) {
            throw new Error("Prioridade inválida. Use BAIXA, MEDIA ou ALTA.");
        }
        if (!STATUS_VALIDOS.includes(chamado.status)) {
            throw new Error("Status inválido. Use ABERTO, EM_ATENDIMENTO ou CONCLUIDO.");
        }
        if (chamado.status === "EM_ATENDIMENTO" && !chamado.tecnico_id) {
            throw new Error("É obrigatório informar um técnico responsável para alterar o chamado para EM_ATENDIMENTO.");
        }
        if (chamado.status === "CONCLUIDO" && (!chamado.solucao || chamado.solucao.trim() === "")) {
            throw new Error("É obrigatório informar uma solução para alterar o chamado para CONCLUIDO.");
        }
        const solicitante = await SolicitanteModel.findByID(chamado.solicitante_id);
        if (!solicitante) {
            throw new Error("Solicitante não encontrado.");
        }
        const categoria = await CategoriaModel.findByID(chamado.categoria_id);
        if (!categoria) {
            throw new Error("Categoria não encontrada.");
        }
        if (chamado.tecnico_id) {
            const tecnico = await TecnicoModel.findByID(chamado.tecnico_id);
            if (!tecnico) {
                throw new Error("Técnico não encontrado.");
            }
        }
        const updatedRows = await ChamadoModel.update(id, chamado);
        if (updatedRows === 0) {
            throw new Error("Chamado não encontrado.");
        }
        return updatedRows;
    }
    // DELETAR UM CHAMADO EXISTENTE PELO ID
    static async deleteChamado(id) {
        const deletedRows = await ChamadoModel.delete(id);
        if (deletedRows === 0) {
            throw new Error("Chamado não encontrado.");
        }
        return deletedRows;
    }
}

module.exports = ChamadoService;