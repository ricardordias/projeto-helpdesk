const solicitanteService = require("../services/solicitanteService");
const responderErro = require("../utils/responderErro");

class solicitanteController {
    static async criar(req, res) {
        try {
            const solicitante = await solicitanteService.criar(req.body);
            return res.status(201).json(solicitante);
        } catch (error) {
            return responderErro(res, error);
        }
    }
}

module.exports = solicitanteController;
