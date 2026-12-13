const chamadoModel = require("../models/chamadoModel");

class relatorioService {
    static async chamadosPorStatus(usuario) {
        if (usuario.perfil === "SOLICITANTE") {
            return await chamadoModel.contarPorStatus({ solicitante_id: usuario.solicitante_id });
        }

        if (usuario.perfil === "TECNICO") {
            return await chamadoModel.contarPorStatus({ tecnico_id: usuario.tecnico_id });
        }

        return await chamadoModel.contarPorStatus();
    }
}

module.exports = relatorioService;
