const CategoriaService = require('../services/categoriaService');

class CategoriaController {
    // MÉTODO PARA LISTAR TODAS AS CATEGORIAS
    static async getAll(req, res) {
        try {
            const categoria = await CategoriaService.getAllCategorias();
            res.json(categoria);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    // MÉTODO PARA BUSCAR UMA CATEGORIA PELO ID
    static async getById(req, res) {
        const categoria = await CategoriaService.getCategoriaById(req.params.id);
        res.json(categoria);
    } catch(error) {
        res.status(404).json({ error: error.message });
    }
    // MÉTODO PARA CRIAR UMA CATEGORIA
    static async create(req, res) {
        try {
            const id = await CategoriaService.createCategoria(req.body);
            res.status(201).json({ message: 'Categoria criada com sucesso.', id });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    // MÉTODO PARA ATUALIZAR UMA CATEGORIA EXISTENTE PELO ID
    static async update(req, res) {
        try {
            const id = req.params.id;
            await CategoriaService.updateCategoria(id, req.body);
            res.json({ message: 'Categoria atualizada com sucesso.' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    // MÉTODO PARA DELETAR UMA CATEGORIA EXISTENTE PELO ID
    static async delete(req, res) {
        try {
            const id = req.params.id;
            await CategoriaService.deleteCategoria(id);
            res.json({ message: 'Categoria deletada com sucesso.' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = CategoriaController;