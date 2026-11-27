const FiltroModel = require("../models/filtroModel");
const SolicitanteModel = require("../models/solicitanteModel");
const CategoriaModel = require("../models/categoriaModel");
const TecnicoModel = require("../models/tecnicoModel");
const PRIORIDADES_VALIDAS = ["BAIXA", "MEDIA", "ALTA"];
const STATUS_VALIDOS = ["ABERTO", "EM_ATENDIMENTO", "CONCLUIDO"];

class FiltroService {
    // BUSCA A QUANTIDADE E TODOS OS CHAMADOS EM ABERTO
    static async getFiltroAberto() {
        const chamados = await FiltroModel.findAberto();
        return {
            quantidade: chamados.length,
            chamados: chamados
        };
    }
    // BUSCA A QUANTIDADE E TODOS OS CHAMADOS EM ATENDIMENTO
    static async getFiltroAtendimento() {
        const chamados = await FiltroModel.findAtendimento();
        return {
            quantidade: chamados.length,
            chamados: chamados
        };
    }
    // BUSCA A QUANTIDADE E TODOS OS CHAMADOS CONCLUÍDO
    static async getFiltroConcluido() {
        const chamados = await FiltroModel.findConcluido();
        return {
            quantidade: chamados.length,
            chamados: chamados
        };
    }
    // BUSCA A QUANTIDADE E TODOS OS CHAMADOS COM PRIORIDADE BAIXA
    static async getFiltroBaixa() {
        const chamados = await FiltroModel.findBaixa();
        return {
            quantidade: chamados.length,
            chamados: chamados
        };
    }
    // BUSCA A QUANTIDADE E TODOS OS CHAMADOS COM PRIORIDADE MEDIA
    static async getFiltroMedia() {
        const chamados = await FiltroModel.findMedia();
        return {
            quantidade: chamados.length,
            chamados: chamados
        };
    }
    // BUSCA A QUANTIDADE E TODOS OS CHAMADOS COM PRIORIDADE ALTA
    static async getFiltroAlta() {
        const chamados = await FiltroModel.findAlta();
        return {
            quantidade: chamados.length,
            chamados: chamados
        };
    }
}

module.exports = FiltroService;