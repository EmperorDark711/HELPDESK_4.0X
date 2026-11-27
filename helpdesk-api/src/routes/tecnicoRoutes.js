const express = require('express');
const TecnicoController = require('../controllers/tecnicoControllers');
const router = express.Router();

// DEFINE A ROTA PARA LISTAR TODOS OS TÉCNICOS
router.get('/', TecnicoController.getAll);
// DEFINE A ROTA PARA LISTAR UM TECNICO PELO ID
router.get('/:id', TecnicoController.getById);
// DEFINE A ROTA PARA CRIAR UM NOVO TÉCNICO
router.post('/', TecnicoController.create);
// DEFINE A ROTA PARA ATUALIZAR UM TÉCNICO EXISTENTE PELO ID
router.put('/:id', TecnicoController.update);
// DEFINE A ROTA PARA DELETAR UM TÉCNICO EXISTENTE PELO ID
router.delete('/:id', TecnicoController.delete);

module.exports = router;