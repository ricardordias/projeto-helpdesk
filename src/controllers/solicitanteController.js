const solicitanteService = require("../services/solicitanteService");
const responderErro = require("../utils/responderErro");

class solicitanteController {
    static async listar(req, res) {
        try {
            const solicitantes = await solicitanteService.listar();
            return res.status(200).json(solicitantes);
        } catch (error) {
            return responderErro(res, error);
        }
    }

    static async buscarPorId(req, res) {
        try {
            const solicitante = await solicitanteService.buscarPorId(req.params.id);
            return res.status(200).json(solicitante);
        } catch (error) {
            return responderErro(res, error);
        }
    }

    static async criar(req, res) {
        try {
            const solicitante = await solicitanteService.criar(req.body);
            return res.status(201).json(solicitante);
        } catch (error) {
            return responderErro(res, error);
        }
    }

    static async atualizar(req, res) {
        try {
            const solicitante = await solicitanteService.atualizar(req.params.id, req.body);
            return res.status(200).json(solicitante);
        } catch (error) {
            return responderErro(res, error);
        }
    }

    static async excluir(req, res) {
        try {
            await solicitanteService.excluir(req.params.id);
            return res.status(204).send();
        } catch (error) {
            return responderErro(res, error);
        }
    }
}

module.exports = solicitanteController;
