import { Router } from "express";
import { login, logout, me } from "../controllers/authController";
import { autenticarToken } from "../middlewares/autenticarToken";
import { verificarAdmin } from "../middlewares/verificarAdmin";
import cadastrarCliente from "../controllers/cliente/clienteController";

const router = Router();

router.post("/login", login);
router.post("/logout", logout);
router.get("/me", autenticarToken, me);

router.post("/clientes", autenticarToken, verificarAdmin, cadastrarCliente);

export default router;
