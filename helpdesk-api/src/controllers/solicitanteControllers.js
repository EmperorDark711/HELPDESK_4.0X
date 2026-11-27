const SolicitanteService = require('../services/solicitanteService');

class SolicitanteController {
    // MÉTODO PARA LISTAR TODOS OS SOLICITANTES
    static async getAll(req, res) {
        try {
            const solicitante = await SolicitanteService.getAllSolicitantes();
            res.json(solicitante);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    // MÉTODO PARA BUSCAR UM SOLICITANTE PELO ID
    static async getById(req, res) {
        const solicitante = await SolicitanteService.getSolicitanteById(req.params.id);
        res.json(solicitante);
    } catch(error) {
        res.status(404).json({ error: error.message });
    }
    // MÉTODO PARA CRIAR UM SOLICITANTE
    static async create(req, res) {
        try {
            const id = await SolicitanteService.createSolicitante(req.body);
            res.status(201).json({ message: 'Solicitante criado com sucesso.', id });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    // MÉTODO PARA ATUALIZAR UM SOLICITANTE EXISTENTE PELO ID
    static async update(req, res) {
        try {
            const id = req.params.id;
            await SolicitanteService.updateSolicitante(id, req.body);
            res.json({ message: 'Solicitante atualizado com sucesso.' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    // MÉTODO PARA DELETAR UM SOLICITANTE EXISTENTE PELO ID
    static async delete(req, res) {
        try {
            const id = req.params.id;
            await SolicitanteService.deleteSolicitante(id);
            res.json({ message: 'Solicitante deletado com sucesso.' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = SolicitanteController;