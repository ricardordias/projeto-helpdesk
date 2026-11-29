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
}

module.exports = authController;
