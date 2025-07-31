import { prisma } from "../lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;

export async function autenticarUsuario(email: string, senha: string) {
  const admin = await prisma.empresa.findUnique({ where: { email } });
  if (admin && (await bcrypt.compare(senha, admin.senhaHash))) {
    const token = jwt.sign({ id: admin.id, role: "ADMIN" }, JWT_SECRET, {
      expiresIn: "1d",
    });
    return { token, role: "ADMIN" };
  }

  const cliente = await prisma.cliente.findUnique({ where: { email } });
  if (cliente && (await bcrypt.compare(senha, cliente.senhaHash))) {
    const token = jwt.sign(
      {
        id: cliente.id,
        role: "CLIENTE",
        empresaId: cliente.empresaId,
      },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    return { token, role: "CLIENTE" };
  }

  throw new Error("Usuário ou senha inválidos");
}
