const CategoriaModel = require("../models/categoriaModel");

class CategoriaService {
  // BUSCA TODAS AS CATEGORIAS CADASTRADAS
  static async getAllCategorias() {
    return await CategoriaModel.findAll();
  }
  // BUSCA UMA CATEGORIA CADASTRADA
  static async getCategoriaById(id) {
    const categoria = await CategoriaModel.findByID(id);
    if (!categoria) {
      throw new Error("Categoria não encontrado.");
    }
    return categoria;
  }
  // CRIAR UMA NOVA CATEGORIA
  static async createCategoria(categoria) {
    const existingCategoria = await CategoriaModel.findByName(categoria.nome);
    if (existingCategoria) {
      throw new Error("Nome já cadastrado.");
    }
    return await CategoriaModel.create(categoria);
  }
  // ATUALIZAR UMA CATEGORIA EXISTENTE
  static async updateCategoria(id, categoria) {
    const updatedRows = await CategoriaModel.update(id, categoria);
    if (updatedRows === 0) {
      throw new Error("Categoria não encontrado.");
    }
    return updatedRows;
  }
  // DELETAR UMA CATEGORIA EXISTENTE
  static async deleteCategoria(id) {
    const deletedRows = await CategoriaModel.delete(id);
    if (deletedRows === 0) {
      throw new Error("Categoria não encontrado.");
    }
    return deletedRows;
  }
}

module.exports = CategoriaService; 