const ChamadoService = require('../services/chamadoService');

class ChamadoController {
    // MÉTODO PARA LISTAR TODOS OS CHAMADOS
    static async getAll(req, res) {
        try {
            const { status, prioridade } = req.query;
            const chamados = await ChamadoService.getAllChamados({ status, prioridade });
            res.json(chamados);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // MÉTODO PARA BUSCAR UM CHAMADO PELO ID
    static async getById(req, res) {
        const chamado = await ChamadoService.getChamadoById(req.params.id);
        res.json(chamado);
    } catch(error) {
        res.status(404).json({ error: error.message });
    }
    // MÉTODO PARA QUANTIFICAR CHAMADOS PELO STATUS
    static async getResumoStatus(req, res) {
        try {
            const resumoS = await ChamadoService.getQuantidadePorStatus();
            res.json(resumoS);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    // MÉTODO PARA QUANTIFICAR CHAMADOS PELA PRIORIDADE
    static async getResumoPrioridade(req, res) {
        try {
            const resumoP = await ChamadoService.getQuantidadePorPrioridade();
            res.json(resumoP);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    // MÉTODO PARA CRIAR UM CHAMADO
    static async create(req, res) {
        try {
            const id = await ChamadoService.createChamado(req.body);
            res.status(201).json({ message: 'Chamado criado com sucesso.', id });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    // MÉTODO PARA ATUALIZAR UM CHAMADO EXISTENTE PELO ID
    static async update(req, res) {
        try {
            const id = req.params.id;
            await ChamadoService.updateChamado(id, req.body);
            res.json({ message: 'Chamado atualizado com sucesso.' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    // MÉTODO PARA DELETAR UM CHAMADO EXISTENTE PELO ID
    static async delete(req, res) {
        try {
            const id = req.params.id;
            await ChamadoService.deleteChamado(id);
            res.json({ message: 'Chamado deletado com sucesso.' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

}

module.exports = ChamadoController;