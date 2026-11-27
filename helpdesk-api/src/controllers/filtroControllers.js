const FiltroService = require('../services/filtroService');

class FiltroController {
    // MÉTODO PARA LISTAGEM E CONTAGEM DE CHAMADOS EM ABERTO
    static async getFiltroOpen(req, res) {
        try {
            const filtroaberto = await FiltroService.getFiltroAberto();
            res.json(filtroaberto);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
     // MÉTODO PARA LISTAGEM E CONTAGEM DE CHAMADOS EM ATENDIMENTO
    static async getFiltroInProgress(req, res) {
        try {
            const filtroatendimento = await FiltroService.getFiltroAtendimento();
            res.json(filtroatendimento);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
     // MÉTODO PARA LISTAGEM E CONTAGEM DE CHAMADOS CONCLUÍDOS
    static async getFiltroCompleted(req, res) {
        try {
            const filtroconcluido = await FiltroService.getFiltroConcluido();
            res.json(filtroconcluido);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    // MÉTODO PARA LISTAGEM E CONTAGEM DE CHAMADOS COM PRIORIDADE BAIXA
    static async getFiltroLow(req, res) {
        try {
            const filtrobaixa = await FiltroService.getFiltroBaixa();
            res.json(filtrobaixa);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    // MÉTODO PARA LISTAGEM E CONTAGEM DE CHAMADOS COM PRIORIDADE MEDIA
    static async getFiltroMedium(req, res) {
        try {
            const filtromedia = await FiltroService.getFiltroMedia();
            res.json(filtromedia);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    // MÉTODO PARA LISTAGEM E CONTAGEM DE CHAMADOS COM PRIORIDADE ALTA
    static async getFiltroHigh(req, res) {
        try {
            const filtroalta = await FiltroService.getFiltroAlta();
            res.json(filtroalta);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = FiltroController;