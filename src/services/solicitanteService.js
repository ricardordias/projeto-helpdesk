const bcrypt = require("bcryptjs");
const usuarioModel = require("../models/usuarioModel");
const solicitanteModel = require("../models/solicitanteModel");

class solicitanteService {
    static async listar() {
        return await solicitanteModel.findAll();
    }

    static async buscarPorId(id) {
        const solicitante = await solicitanteModel.findById(id);
        if (!solicitante) {
            const error = new Error("Solicitante não encontrado.");
            error.status = 404;
            throw error;
        }
        return solicitante;
    }

    static async criar({ nome, email, setor, senha } = {}) {
        const nomeLimpo = typeof nome === "string" ? nome.trim() : "";
        const emailLimpo = typeof email === "string" ? email.trim() : "";
        const setorLimpo = typeof setor === "string" ? setor.trim() : "";

        if (!nomeLimpo || !emailLimpo || !setorLimpo) {
            const error = new Error("Nome, e-mail e setor são obrigatórios.");
            error.status = 400;
            throw error;
        }

        if (senha !== undefined && senha !== null && String(senha).trim() !== "") {
            const existente = await usuarioModel.findByEmail(emailLimpo);
            if (existente) {
                const error = new Error("E-mail já cadastrado.");
                error.status = 400;
                throw error;
            }

            const senha_hash = await bcrypt.hash(String(senha), 10);
            const solicitante_id = await solicitanteModel.create({
                nome: nomeLimpo,
                email: emailLimpo,
                setor: setorLimpo
            });

            await usuarioModel.create({
                nome: nomeLimpo,
                email: emailLimpo,
                senha_hash,
                perfil: "SOLICITANTE",
                solicitante_id,
                tecnico_id: null
            });

            return { id: solicitante_id, nome: nomeLimpo, email: emailLimpo, setor: setorLimpo };
        }

        const solicitante_id = await solicitanteModel.create({
            nome: nomeLimpo,
            email: emailLimpo,
            setor: setorLimpo
        });

        return { id: solicitante_id, nome: nomeLimpo, email: emailLimpo, setor: setorLimpo };
    }

    static async atualizar(id, { nome, email, setor } = {}) {
        const nomeLimpo = typeof nome === "string" ? nome.trim() : "";
        const emailLimpo = typeof email === "string" ? email.trim() : "";
        const setorLimpo = typeof setor === "string" ? setor.trim() : "";

        if (!nomeLimpo || !emailLimpo || !setorLimpo) {
            const error = new Error("Nome, e-mail e setor são obrigatórios.");
            error.status = 400;
            throw error;
        }

        const existente = await solicitanteModel.findById(id);
        if (!existente) {
            const error = new Error("Solicitante não encontrado.");
            error.status = 404;
            throw error;
        }

        await solicitanteModel.update(id, {
            nome: nomeLimpo,
            email: emailLimpo,
            setor: setorLimpo
        });

        return await solicitanteModel.findById(id);
    }

    static async excluir(id) {
        const existente = await solicitanteModel.findById(id);
        if (!existente) {
            const error = new Error("Solicitante não encontrado.");
            error.status = 404;
            throw error;
        }

        const totalChamados = await solicitanteModel.countChamados(id);
        const totalUsuarios = await solicitanteModel.countUsuarios(id);

        if (totalChamados > 0 || totalUsuarios > 0) {
            const error = new Error(
                "Não é possível excluir o solicitante pois existem chamados ou conta de acesso vinculados."
            );
            error.status = 409;
            throw error;
        }

        await solicitanteModel.delete(id);
    }
}

module.exports = solicitanteService;
