import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

export const authToken = (req, res, next) => {
  const token =
    req.cookies?.access_token || req.headers["authorization"]?.split(" ")[1];
  if (!token) {
    return res
      .status(401)
      .json({ message: "Acesso negado. Token não fornecido." });
  }

  try {
    if (!JWT_SECRET) {
      throw new Error("JWT_SECRET não está definido nas variáveis de ambiente");
    }
    const decoded = jwt.verify(token, JWT_SECRET, { clockTolerance: 10 });
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ message: "Token inválido ou expirado." });
  }
};
