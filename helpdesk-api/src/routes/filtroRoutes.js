const express = require('express');
const FiltroController = require('../controllers/filtroControllers');
const router = express.Router();

// DEFINE A ROTA PARA QUANTIFICAR E LISTAR CHAMADOS EM ABERTO.
router.get('/ABERTOS', FiltroController.getFiltroOpen);
// DEFINE A ROTA PARA QUANTIFICAR E LISTAR CHAMADOS EM ATENDIMENTO.
router.get('/EM_ANDAMENTO', FiltroController.getFiltroInProgress);
// DEFINE A ROTA PARA QUANTIFICAR E LISTAR CHAMADOS CONCLUÍDO.
router.get('/CONCLUIDOS', FiltroController.getFiltroCompleted);
// DEFINE A ROTA PARA QUANTIFICAR E LISTAR CHAMADOS COM PRIORIDADE BAIXA.
router.get('/BAIXAS', FiltroController.getFiltroLow);
// DEFINE A ROTA PARA QUANTIFICAR E LISTAR CHAMADOS COM PRIORIDADE MEDIA.
router.get('/MEDIAS', FiltroController.getFiltroMedium);
// DEFINE A ROTA PARA QUANTIFICAR E LISTAR CHAMADOS  COM PRIORIDADE ALTA.
router.get('/ALTAS', FiltroController.getFiltroHigh);

module.exports = router;