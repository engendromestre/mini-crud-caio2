import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export const generateToken = (user) => {
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET não está definido nas variáveis de ambiente");
  }
  const payload = {
    id: user.id,
    email: user.email,
  };
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1d" });
};

export const verifyToken = (token) => {
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET não está definido nas variáveis de ambiente");
  }
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    throw new Error("Token inválido ou expirado");
  }
};
