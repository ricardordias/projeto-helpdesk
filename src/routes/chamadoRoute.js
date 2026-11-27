const express = require("express");
const chamadoController = require("../controllers/chamadoController");
const authMiddleware = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/authorizationMiddleware");

const router = express.Router();

router.use(authMiddleware);

router.post("/", authorize("SOLICITANTE"), chamadoController.criar);
router.get("/", chamadoController.listar);
router.get("/:id", chamadoController.buscarPorId);
router.put("/:id", authorize("TECNICO", "ADMIN"), chamadoController.atualizar);
router.delete("/:id", authorize("ADMIN"), chamadoController.excluir);

module.exports = router;
