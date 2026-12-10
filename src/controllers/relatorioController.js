const relatorioService = require("../services/relatorioService");
const responderErro = require("../utils/responderErro");

class relatorioController {
    static async chamadosPorStatus(req, res) {
        try {
            const resultado = await relatorioService.chamadosPorStatus(req.user);
            return res.status(200).json(resultado);
        } catch (error) {
            return responderErro(res, error);
        }
    }
}

module.exports = relatorioController;
