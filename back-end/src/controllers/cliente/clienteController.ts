import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import bcrypt from "bcrypt";

export default async function cadastrarCliente(req: Request, res: Response) {
  const { nome, email, senha, segmento } = req.body;
  const empresaId = req.user?.id; // id do admin logado (empresa)

  if (!nome || !email || !senha || !segmento) {
    return res.status(400).json({ erro: "Preencha todos os campos" });
  }
  if (!empresaId) {
    return res.status(401).json({ erro: "Empresa não identificada" });
  }

  try {
    const senhaHash = await bcrypt.hash(senha, 10);

    const cliente = await prisma.cliente.create({
      data: {
        nome,
        email,
        senhaHash,
        segmento,
        empresaId,
      },
    });
    res.status(201).json({ cliente });
  } catch (error: any) {
    if (error.code === "P2002") {
      return res.status(409).json({ erro: "Email já cadastrado" });
    }
    res.status(500).json({ erro: error.message });
  }
}
