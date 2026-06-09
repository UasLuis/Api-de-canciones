const express = require("express");
const router = express.Router();
const { songs } = require("../data");

router.get("/", (req, res) => res.json(songs));

router.get("/:id", (req, res) => {
  const song = songs.find(s => s.id == req.params.id);
  if (!song) return res.status(404).json({ error: "No encontrada" });
  res.json(song);
});

router.post("/", (req, res) => {
  const song = { id: songs.length + 1, ...req.body };
  songs.push(song);
  res.json(song);
});

router.put("/:id", (req, res) => {
  const song = songs.find(s => s.id == req.params.id);
  if (!song) return res.status(404).json({ error: "No encontrada" });

  Object.assign(song, req.body);
  res.json(song);
});

router.delete("/:id", (req, res) => {
  const index = songs.findIndex(s => s.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: "No encontrada" });

  songs.splice(index, 1);
  res.json({ message: "Canción eliminada" });
});

module.exports = router;
