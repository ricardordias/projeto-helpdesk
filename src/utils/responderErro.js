function responderErro(res, error) {
    return res.status(error.status || 500).json({
        erro: error.message || "Erro interno do servidor"
    });
}

module.exports = responderErro;
