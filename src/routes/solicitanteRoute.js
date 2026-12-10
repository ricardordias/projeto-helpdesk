const express = require("express");
const solicitanteController = require("../controllers/solicitanteController");
const authMiddleware = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/authorizationMiddleware");

const router = express.Router();

router.use(authMiddleware);
router.use(authorize("ADMIN"));

router.get("/", solicitanteController.listar);
router.get("/:id", solicitanteController.buscarPorId);
router.post("/", solicitanteController.criar);
router.put("/:id", solicitanteController.atualizar);
router.delete("/:id", solicitanteController.excluir);

module.exports = router;
