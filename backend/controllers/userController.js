import db from "../db.js";
import bcrypt from "bcrypt";

const hashPassword = (password) => {
  const salt = 10;
  return bcrypt.hashSync(password, salt);
};

export const getUsers = async (_, res) => {
  const q = "Select id, name, email, createdAt, updatedAt from users";

  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.status(200).json(data);
  });
};

export const createUser = async (req, res) => {
  const hashedPassword = hashPassword(req.body.password);

  const q = "INSERT INTO users (`name`, `email`, `password`) VALUES (?)";
  const values = [req.body.name, req.body.email, hashedPassword];

  db.query(q, [values], (err) => {
    if (err) return res.status(500).json(err);
    return res.status(200).json("Usuário criado com sucesso!");
  });
};

export const updateUser = async (req, res) => {
  try {
    const userExists = await checkUserExists(req.params.id);
    if (!userExists) return res.status(404).json("Usuário não encontrado!");

    const hashedPassword = hashPassword(req.body.password);
    const q =
      "UPDATE users SET `name` = ?, `email` = ?, `password` = ? WHERE `id` = ?";
    const values = [
      req.body.name,
      req.body.email,
      hashedPassword,
      req.params.id,
    ];

    db.query(q, values, (err) => {
      if (err) return res.status(500).json(err);
      return res.status(200).json("Usuário atualizado com sucesso!");
    });
  } catch (err) {
    return res.status(500).json(err);
  }
};

export const deleteUser = async (req, res) => {
  try {
    const userExists = await checkUserExists(req.params.id);
    if (!userExists) return res.status(404).json("Usuário não encontrado!");

    const q = "DELETE FROM users WHERE `id` = ?";
    db.query(q, [req.params.id], (err) => {
      if (err) return res.status(500).json(err);
      return res.status(200).json("Usuário deletado com sucesso!");
    });
  } catch (err) {
    return res.status(500).json(err);
  }
};

const checkUserExists = (id) => {
  return new Promise((resolve, reject) => {
    const q = "SELECT * FROM users WHERE `id` = ?";
    db.query(q, [id], (err, results) => {
      if (err) return reject(err);
      if (results.length === 0) return resolve(false);
      resolve(true);
    });
  });
};
