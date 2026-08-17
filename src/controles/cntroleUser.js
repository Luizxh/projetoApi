import { users } from "../data/userDatas.js";

export const getAllUsers = (req, res) => {
  return res.status(200).json({
    data: users,
    error: null
  });
};

export const getUserById = (req, res) => {
  const { id } = req.params;
  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return res.status(404).json({
      data: null,
      error: "Usuário não encontrado."
    });
  }

  return res.status(200).json({
    data: user,
    error: null
  });
};

export const createUser = (req, res) => {
  // O "|| {}" garante que o código não quebre com erro de "undefined"
  const { name, email } = req.body || {};

  if (!name || typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({
      data: null,
      error: 'O campo "name" é obrigatório e deve ser uma string válida.'
    });
  }

  if (!email || typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({
      data: null,
      error: 'O campo "email" é obrigatório e deve conter um e-mail válido.'
    });
  }

  const newUser = {
    id: Date.now(),
    name: name.trim(),
    email: email.trim().toLowerCase()
  };

  users.push(newUser);

  return res.status(201).json({
    data: newUser,
    error: null
  });
};