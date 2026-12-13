const chamadoService = require("../services/chamadoService");
const responderErro = require("../utils/responderErro");

class chamadoController {
    static async criar(req, res) {
        try {
            const chamado = await chamadoService.criar(req.body, req.user);
            return res.status(201).json(chamado);
        } catch (error) {
            return responderErro(res, error);
        }
    }

    static async listar(req, res) {
        try {
            const chamados = await chamadoService.listar(req.user, req.query);
            return res.status(200).json(chamados);
        } catch (error) {
            return responderErro(res, error);
        }
    }

    static async buscarPorId(req, res) {
        try {
            const chamado = await chamadoService.buscarPorId(req.params.id, req.user);
            return res.status(200).json(chamado);
        } catch (error) {
            return responderErro(res, error);
        }
    }

    static async atualizar(req, res) {
        try {
            const chamado = await chamadoService.atualizar(req.params.id, req.body, req.user);
            return res.status(200).json(chamado);
        } catch (error) {
            return responderErro(res, error);
        }
    }

    static async excluir(req, res) {
        try {
            const resultado = await chamadoService.excluir(req.params.id, req.user);
            return res.status(200).json(resultado);
        } catch (error) {
            return responderErro(res, error);
        }
    }
}

module.exports = chamadoController;
