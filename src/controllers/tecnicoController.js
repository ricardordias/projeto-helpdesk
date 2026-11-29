const tecnicoService = require("../services/tecnicoService");
const responderErro = require("../utils/responderErro");

class tecnicoController {
    static async listarTecnicos(req, res) {
        try {
            const tecnicos = await tecnicoService.listarTecnicos();
            return res.status(200).json(tecnicos);
        } catch (error) {
            return responderErro(res, error);
        }
    }

    static async criar(req, res) {
        try {
            const tecnico = await tecnicoService.criar(req.body);
            return res.status(201).json(tecnico);
        } catch (error) {
            return responderErro(res, error);
        }
    }
}

module.exports = tecnicoController;
