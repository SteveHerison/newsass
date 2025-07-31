// src/routes/index.ts
import { Router } from "express";
import { login, logout, me } from "../controllers/authController";
import { autenticarToken } from "../middlewares/autenticarToken";

const router = Router();

router.post("/login", login);
router.post("/logout", logout);
router.get("/me", autenticarToken, me);

export default router;
