const responderErro = require("../utils/responderErro");

function errorMiddleware(err, req, res, next) {
    console.error(err);
    return responderErro(res, err);
}

module.exports = errorMiddleware;
