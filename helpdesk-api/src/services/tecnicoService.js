const TecnicoModel = require("../models/tecnicoModel");

class TecnicoService {
  // BUSCA TODOS OS TÉCNICOS CADASTRADOS
  static async getAllTecnicos() {
    return await TecnicoModel.findAll();
  }
  // BUSCA UM TÉCNICO CADASTRADO
  static async getTecnicoById(id) {
    const tecnico = await TecnicoModel.findByID(id);
    if (!tecnico) {
      throw new Error("Tecnico não encontrado.");
    }
    return tecnico;
  }
  // CRIAR UM NOVO TÉCNICO
  static async createTecnico(tecnico) {
    const existingTecnico = await TecnicoModel.findByEmail(tecnico.email);
    if (existingTecnico) {
      throw new Error("Email já cadastrado.");
    }
    return await TecnicoModel.create(tecnico);
  }
  // ATUALIZAR UM TÉCNICO EXISTENTE PELO ID
  static async updateTecnico(id, tecnico) {
    const updatedRows = await TecnicoModel.update(id, tecnico);
    if (updatedRows === 0) {
      throw new Error("Técnico não encontrado.");
    }
    return updatedRows;
  }
  // DELETAR UM TÉCNICO EXISTENTE PELO ID
  static async deleteTecnico(id) {
    const deletedRows = await TecnicoModel.delete(id);
    if (deletedRows === 0) {
      throw new Error("Técnico não encontrado.");
    }
    return deletedRows;
  }
}

module.exports = TecnicoService;