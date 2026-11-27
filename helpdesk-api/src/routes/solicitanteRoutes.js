const express = require('express');
const SolicitanteController = require('../controllers/solicitanteControllers');
const router = express.Router();

// DEFINE A ROTA PARA LISTAR TODOS OS SOLICITANTES
router.get('/', SolicitanteController.getAll);
// DEFINE A ROTA PARA LISTAR UM SOLICITANTE PELO ID
router.get('/:id', SolicitanteController.getById);
// DEFINE A ROTA PARA CRIAR UM NOVO SOLICITANTE
router.post('/', SolicitanteController.create);
// DEFINE A ROTA PARA ATUALIZAR UM SOLICITANTE EXISTENTE PELO ID
router.put('/:id', SolicitanteController.update);
// DEFINE A ROTA PARA DELETAR UM SOLICITANTE EXISTENTE PELO ID
router.delete('/:id', SolicitanteController.delete);

module.exports = router;