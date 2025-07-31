import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma";

async function main() {
  const senha = "adminnexmagrupo";
  const senhaHash = await bcrypt.hash(senha, 10);

  const admin = await prisma.empresa.create({
    data: {
      nome: "Admin Nexma",
      email: "admin@nexma.com",
      senhaHash,
    },
  });

  console.log("Admin criado:", admin);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
