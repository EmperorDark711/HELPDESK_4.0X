const express = require('express');
const ChamadoController = require('../controllers/chamadoControllers');
const router = express.Router();

// DEFINE A ROTA PARA LISTAR TODOS OS CHAMADOS
router.get('/', ChamadoController.getAll);
// DEFINE A ROTA PARA LISTAR UM CHAMADO PELO ID
router.get('/:id', ChamadoController.getById);
// DEFINE A ROTA PARA CRIAR UM NOVO CHAMADO
router.post('/', ChamadoController.create);
// DEFINE A ROTA PARA ATUALIZAR UM CHAMADO EXISTENTE PELO ID
router.put('/:id', ChamadoController.update);
// DEFINE A ROTA PARA DELETAR UM CHAMADO EXISTENTE PELO ID
router.delete('/:id', ChamadoController.delete);

module.exports = router;