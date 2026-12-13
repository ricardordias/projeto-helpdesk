function responderErro(res, error) {
    const status = error.status || 500;
    const mensagem = status >= 500
        ? "Erro interno do servidor."
        : (error.message || "Erro ao processar a requisição.");

    return res.status(status).json({ erro: mensagem });
}

module.exports = responderErro;
