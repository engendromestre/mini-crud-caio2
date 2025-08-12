import bcrypt from "bcrypt";
import db from "../db.js";
import { generateToken, verifyToken } from "../services/authService.js";

export const login = (req, res) => {
  const q = "SELECT * FROM users WHERE email = ?";
  db.query(q, [req.body.email], async (err, data) => {
    if (err) return res.status(500).send(err);
    if (data.length === 0)
      return res.status(404).send("Usuário não encontrado");

    const user = data[0];
    const isPasswordValid = await bcrypt.compare(
      req.body.password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).send("Senha incorreta");
    }

    const token = generateToken(user);
    const { password, ...safeUser } = user;
    res.cookie("access_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      path: "/",
      maxAge: 24 * 60 * 60 * 1000, // 1 dia
    });
    res.status(200).json({ message: "Login bem-sucedido", user: safeUser });
  });
};

export const logout = (req, res) => {
  res.cookie("access_token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/",
    expires: new Date(0), // expira imediatamente
  });
  res.status(200).json({ message: "Logout realizado com sucesso!" });
};

export const me = (req, res) => {
  console.log("Cookies recebidos:", req.cookies);
  try {
    const token = req.cookies.access_token;
    if (!token) {
      return res.status(401).json({ message: "Não autenticado" });
    }

    const decoded = verifyToken(token);

    // Busca o usuário pelo ID do token
    const q =
      "SELECT id, name, email, createdAt, updatedAt FROM users WHERE id = ?";
    db.query(q, [decoded.id], (err, data) => {
      if (err) return res.status(500).send(err);
      if (data.length === 0)
        return res.status(404).send("Usuário não encontrado");
      res.status(200).json({ user: data[0] });
    });
  } catch (error) {
    return res.status(401).json({ message: "Token inválido ou expirado" });
  }
};

