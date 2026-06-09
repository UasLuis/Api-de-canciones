const express = require("express");
const app = express();
const songsRoutes = require("./routes/songs");
const authRoutes = require("./routes/auth");

app.use(express.json());
app.use("/api/songs", songsRoutes);
app.use("/api/auth", authRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
