const express = require('express');
const CategoriaController = require('../controllers/categoriaControllers');
const router = express.Router();

// DEFINE A ROTA PARA LISTAR TODAS AS CATEGORIAS
router.get('/', CategoriaController.getAll);
// DEFINE A ROTA PARA LISTAR UMA CATEGORIA PELO ID
router.get('/:id', CategoriaController.getById);
// DEFINE A ROTA PARA CRIAR UMA NOVA CATEGORIA
router.post('/', CategoriaController.create);
// DEFINE A ROTA PARA ATUALIZAR UMA CATEGORIA EXISTENTE PELO ID
router.put('/:id', CategoriaController.update);
// DEFINE A ROTA PARA DELETAR UMA CATEGORIA EXISTENTE PELO ID
router.delete('/:id', CategoriaController.delete);

module.exports = router;