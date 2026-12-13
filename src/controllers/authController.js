const usuarioService = require("../services/usuarioService");
const responderErro = require("../utils/responderErro");

class authController {
    static async login(req, res) {
        try {
            const result = await usuarioService.login(req.body);
            return res.status(200).json(result);
        } catch (error) {
            return responderErro(res, error);
        }
    }

    static async me(req, res) {
        try {
            const usuario = await usuarioService.buscarAutenticado(req.user.id);
            return res.status(200).json(usuario);
        } catch (error) {
            return responderErro(res, error);
        }
    }
}

module.exports = authController;
