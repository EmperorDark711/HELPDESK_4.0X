const SolicitanteModel = require("../models/solicitanteModel");

class SolicitanteService {
  // BUSCA TODOS OS SOLICITANTES CADASTRADOS
  static async getAllSolicitantes() {
    return await SolicitanteModel.findAll();
  }
 // BUSCA UM SOLICITANTE CADASTRADO
  static async getSolicitanteById(id) {
    const solicitante = await SolicitanteModel.findByID(id);
    if (!solicitante) {
      throw new Error("Solicitante não encontrado.");
    }
    return solicitante;
  }
  // CRIAR UM NOVO SOLICITANTE
  static async createSolicitante(solicitante) {
    const existingSolicitante = await SolicitanteModel.findByEmail(solicitante.email);
    if (existingSolicitante) {
      throw new Error("Email já cadastrado.");
    }
    return await SolicitanteModel.create(solicitante);
  }
  // ATUALIZAR UM SOLICITANTE EXISTENTE PELO ID
  static async updateSolicitante(id, solicitante) {
    const updatedRows = await SolicitanteModel.update(id, solicitante);
    if (updatedRows === 0) {
      throw new Error("Solicitante não encontrado.");
    }
    return updatedRows;
  }
  // DELETAR UM SOLICITANTE EXISTENTE PELO ID
  static async deleteSolicitante(id) {
    const deletedRows = await SolicitanteModel.delete(id);
    if (deletedRows === 0) {
      throw new Error("Solicitante não encontrado.");
    }
    return deletedRows;
  }
}

module.exports = SolicitanteService;