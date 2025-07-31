import { prisma } from "../../lib/prisma";

interface AutRequst {
  email: string;
  password: string;
}

export class AuthUserService {
  async execute({ email, password }: AutRequst) {
    const user = await prisma.empresa.findUnique({
      where: { email },
    });
    if (!user) {
      throw new Error("Email ou senha incorreta");
    }
  }
}
