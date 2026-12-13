const chamadoModel = require("../models/chamadoModel");
const categoriaModel = require("../models/categoriaModel");
const tecnicoModel = require("../models/tecnicoModel");

const PRIORIDADES_VALIDAS = ["BAIXA", "MEDIA", "ALTA"];
const STATUS_VALIDOS = ["ABERTO", "EM_ATENDIMENTO", "CONCLUIDO"];
const CAMPOS_PROIBIDOS = ["solicitante_id", "tecnico_id", "status", "solucao", "criado_em"];
const CAMPOS_ATUALIZAVEIS_ADMIN = ["tecnico_id", "prioridade", "status", "solucao"];
const CAMPOS_ATUALIZAVEIS_TECNICO = ["status", "solucao"];

class chamadoService {
    static async criar(body = {}, usuario) {
        const { titulo, descricao, prioridade, categoria_id } = body;

        if (!titulo || !descricao || !prioridade || !categoria_id) {
            const error = new Error("Título, descrição, prioridade e categoria são obrigatórios.");
            error.status = 400;
            throw error;
        }

        if (!PRIORIDADES_VALIDAS.includes(prioridade)) {
            const error = new Error("Prioridade inválida. Use BAIXA, MEDIA ou ALTA.");
            error.status = 400;
            throw error;
        }

        if (Object.keys(body).some(campo => CAMPOS_PROIBIDOS.includes(campo))) {
            const error = new Error("Campos não permitidos na abertura de chamado.");
            error.status = 400;
            throw error;
        }

        const categoria = await categoriaModel.findById(categoria_id);
        if (!categoria) {
            const error = new Error("Categoria não encontrada.");
            error.status = 400;
            throw error;
        }

        const id = await chamadoModel.create({
            titulo,
            descricao,
            prioridade,
            solicitante_id: usuario.solicitante_id,
            categoria_id
        });

        return await chamadoModel.findById(id);
    }

    static async listar(usuario, query = {}) {
        const { status, prioridade } = query;

        if (status !== undefined && status !== "" && !STATUS_VALIDOS.includes(status)) {
            const error = new Error("Status inválido. Use ABERTO, EM_ATENDIMENTO ou CONCLUIDO.");
            error.status = 400;
            throw error;
        }

        if (prioridade !== undefined && prioridade !== "" && !PRIORIDADES_VALIDAS.includes(prioridade)) {
            const error = new Error("Prioridade inválida. Use BAIXA, MEDIA ou ALTA.");
            error.status = 400;
            throw error;
        }

        const filtros = {
            status: status || undefined,
            prioridade: prioridade || undefined
        };

        if (usuario.perfil === "SOLICITANTE") {
            return await chamadoModel.findAllBySolicitante(usuario.solicitante_id, filtros);
        }

        if (usuario.perfil === "TECNICO") {
            return await chamadoModel.findAllByTecnico(usuario.tecnico_id, filtros);
        }

        return await chamadoModel.findAll(filtros);
    }

    static async buscarPorId(id, usuario) {
        return await this._buscarChamadoPermitido(id, usuario);
    }

    static async atualizar(id, body, usuario) {
        if (!["TECNICO", "ADMIN"].includes(usuario.perfil)) {
            const error = new Error("Acesso negado para este perfil.");
            error.status = 403;
            throw error;
        }

        const camposPermitidos = usuario.perfil === "ADMIN"
            ? CAMPOS_ATUALIZAVEIS_ADMIN
            : CAMPOS_ATUALIZAVEIS_TECNICO;

        const campos = Object.keys(body || {});
        if (campos.length === 0) {
            const error = new Error("Informe ao menos um campo para atualizar.");
            error.status = 400;
            throw error;
        }

        const camposNaoPermitidos = campos.filter(campo => !camposPermitidos.includes(campo));
        if (camposNaoPermitidos.length > 0) {
            const error = new Error(`Campos não permitidos para atualização: ${camposNaoPermitidos.join(", ")}.`);
            error.status = 400;
            throw error;
        }

        if (body.prioridade !== undefined && !PRIORIDADES_VALIDAS.includes(body.prioridade)) {
            const error = new Error("Prioridade inválida. Use BAIXA, MEDIA ou ALTA.");
            error.status = 400;
            throw error;
        }

        if (body.status !== undefined && !STATUS_VALIDOS.includes(body.status)) {
            const error = new Error("Status inválido. Use ABERTO, EM_ATENDIMENTO ou CONCLUIDO.");
            error.status = 400;
            throw error;
        }

        const chamado = await this._buscarChamadoPermitido(id, usuario);

        let tecnico_id = chamado.tecnico_id;
        if (body.tecnico_id !== undefined) {
            if (body.tecnico_id === null) {
                const error = new Error("Informe um técnico válido para atribuição.");
                error.status = 400;
                throw error;
            }

            const tecnico = await tecnicoModel.findById(body.tecnico_id);
            if (!tecnico) {
                const error = new Error("Técnico não encontrado.");
                error.status = 400;
                throw error;
            }
            tecnico_id = body.tecnico_id;
        }

        const novoStatus = body.status !== undefined ? body.status : chamado.status;
        const novaSolucao = body.solucao !== undefined ? body.solucao : chamado.solucao;

        if (novoStatus === "EM_ATENDIMENTO" && !tecnico_id) {
            const error = new Error("É necessário um técnico responsável para iniciar o atendimento.");
            error.status = 400;
            throw error;
        }

        if (novoStatus === "CONCLUIDO") {
            if (!tecnico_id) {
                const error = new Error("É necessário um técnico responsável para concluir o chamado.");
                error.status = 400;
                throw error;
            }
            if (!novaSolucao || !String(novaSolucao).trim()) {
                const error = new Error("É necessário registrar uma solução para concluir o chamado.");
                error.status = 400;
                throw error;
            }
        }

        const atualizacoes = {};
        if (body.tecnico_id !== undefined) atualizacoes.tecnico_id = body.tecnico_id;
        if (body.prioridade !== undefined) atualizacoes.prioridade = body.prioridade;
        if (body.status !== undefined) atualizacoes.status = body.status;
        if (body.solucao !== undefined) atualizacoes.solucao = body.solucao;

        await chamadoModel.update(id, atualizacoes);

        return await this._buscarChamadoPermitido(id, usuario);
    }

    static async excluir(id, usuario) {
        if (usuario.perfil !== "ADMIN") {
            const error = new Error("Acesso negado para este perfil.");
            error.status = 403;
            throw error;
        }

        const chamado = await chamadoModel.findById(id);
        if (!chamado) {
            const error = new Error("Chamado não encontrado.");
            error.status = 404;
            throw error;
        }

        await chamadoModel.delete(id);
        return { mensagem: "Chamado excluído com sucesso." };
    }

    static async _buscarChamadoPermitido(id, usuario) {
        let chamado;

        if (usuario.perfil === "SOLICITANTE") {
            chamado = await chamadoModel.findByIdAndSolicitante(id, usuario.solicitante_id);
        } else if (usuario.perfil === "TECNICO") {
            chamado = await chamadoModel.findByIdAndTecnico(id, usuario.tecnico_id);
        } else {
            chamado = await chamadoModel.findById(id);
        }

        if (!chamado) {
            const error = new Error("Chamado não encontrado.");
            error.status = 404;
            throw error;
        }

        return chamado;
    }
}

module.exports = chamadoService;
