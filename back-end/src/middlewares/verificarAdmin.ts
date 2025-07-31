// src/middlewares/verificarAdmin.ts
import { Request, Response, NextFunction } from "express";

export function verificarAdmin(
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (!req.user || req.user.role !== "ADMIN") {
    return res.status(403).json({ erro: "Acesso negado. Apenas admins." });
  }
  next();
}
