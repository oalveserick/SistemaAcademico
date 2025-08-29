const express = require("express");
const path = require("path");
const salasDeAulaRoutes = require("./routes/SalaDeAulaRotas");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rotas de API
app.use("/salasdeaula", salasDeAulaRoutes);

// Servir arquivos estáticos (front-end)
app.use(express.static(path.join(__dirname, "..", "public")));

// Rota raiz -> index.html
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
