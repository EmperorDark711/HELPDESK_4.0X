const TecnicoService = require('../services/tecnicoService');


class TecnicoController {
    // MÉTODO PARA LISTAR TODOS OS TÉCNICOS
    static async getAll(req, res) {
        try {
            const tecnico = await TecnicoService.getAllTecnicos();
            res.json(tecnico);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    // MÉTODO PARA BUSCAR UM TÉCNICO PELO ID
    static async getById(req, res) {
        const tecnico = await TecnicoService.getTecnicoById(req.params.id);
        res.json(tecnico);
    } catch(error) {
        res.status(404).json({ error: error.message });
    }
    // MÉTODO PARA CRIAR UM TÉCNICO
    static async create(req, res) {
        try {
            const id = await TecnicoService.createTecnico(req.body);
            res.status(201).json({ message: 'Técnico criado com sucesso.', id });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    // MÉTODO PARA ATUALIZAR UM TÉCNICO EXISTENTE PELO ID
    static async update(req, res) {
        try {
            const id = req.params.id;
            await TecnicoService.updateTecnico(id, req.body);
            res.json({ message: 'Técnico atualizado com sucesso.' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    // MÉTODO PARA DELETAR UM TÉCNICO EXISTENTE PELO ID
    static async delete(req, res) {
        try {
            const id = req.params.id;
            await TecnicoService.deleteTecnico(id);
            res.json({ message: 'Técnico deletado com sucesso.' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = TecnicoController;