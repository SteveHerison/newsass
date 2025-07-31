declare namespace Express {
  export interface Request {
    user?: {
      id: string;
      role: "ADMIN" | "CLIENTE";
      empresaId?: string;
    };
  }
}
