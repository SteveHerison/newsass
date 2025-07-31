import { Request, Response } from "express";
import { autenticarUsuario } from "../services/authService";

export async function login(req: Request, res: Response) {
  const { email, senha } = req.body;

  try {
    const { token, role } = await autenticarUsuario(email, senha);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24, // 1 dia
    });

    res.json({ role });
  } catch (error: any) {
    res.status(401).json({ erro: error.message });
  }
}

export function logout(req: Request, res: Response) {
  res.clearCookie("token");
  res.json({ mensagem: "Deslogado com sucesso" });
}

export function me(req: Request, res: Response) {
  res.json(req.user); // req.user virá do middleware de autenticação
}
