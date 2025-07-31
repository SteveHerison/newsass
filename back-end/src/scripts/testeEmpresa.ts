// src/scripts/testeEmpresa.ts
import { prisma } from "../lib/prisma";

async function main() {
  const empresa = await prisma.empresa.create({
    data: {
      nome: "Grupo Nexma",
      email: "nexma@example.com",
      senhaHash: "senha_criptografada",
    },
  });

  console.log("Empresa criada:", empresa);
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());
