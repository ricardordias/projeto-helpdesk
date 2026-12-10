const express = require("express");
const relatorioController = require("../controllers/relatorioController");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.use(authMiddleware);
router.get("/chamados-por-status", relatorioController.chamadosPorStatus);

module.exports = router;
