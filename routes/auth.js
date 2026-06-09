const express = require("express");
const router = express.Router();
const { users } = require("../data");

router.post("/register", (req, res) => {
  const { username, password } = req.body;
  users.push({ username, password });
  res.json({ message: "Usuario registrado" });
});

router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: "Credenciales inválidas" });

  // Token simulado (sin JWT)
  res.json({ token: "token_" + username });
});

module.exports = router;
