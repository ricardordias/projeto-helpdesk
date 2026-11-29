const categoriaService = require("../services/categoriaService");
const responderErro = require("../utils/responderErro");

class categoriaController {
    static async listarCategorias(req, res) {
        try {
            const categorias = await categoriaService.listarCategorias();
            return res.status(200).json(categorias);
        } catch (error) {
            return responderErro(res, error);
        }
    }
}

module.exports = categoriaController;
