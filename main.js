const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});

app.get("/pokemon", async (req, res) => {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10");
  const data = await response.json();
  res.json(data.results);
});

app.listen(port, () => {
  console.log("Servidor iniciado en http://localhost:3000");
});
