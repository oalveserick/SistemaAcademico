const express = require("express");
const SalaDeAula = require("../models/SalaDeAula");

const router = express.Router();

// GET ALL
router.get("/", (req, res) => {
    SalaDeAula.getAll((err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// GET BY ID
router.get("/:id", (req, res) => {
    SalaDeAula.getById(req.params.id, (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ message: "Sala não encontrada" });
        res.json(row);
    });
});

// INSERT
router.post("/", (req, res) => {
    const { descricao, localizacao, capacidade } = req.body;
    if (!descricao || !localizacao || !capacidade) {
        return res.status(400).json({ message: "Campos obrigatórios: descricao, localizacao, capacidade" });
    }

    SalaDeAula.insert(descricao, localizacao, capacidade, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Sala criada com sucesso", id: result.id });
    });
});

// UPDATE
router.put("/:id", (req, res) => {
    const { descricao, localizacao, capacidade } = req.body;
    SalaDeAula.update(req.params.id, descricao, localizacao, capacidade, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.changes === 0) return res.status(404).json({ message: "Sala não encontrada ou já removida" });
        res.json({ message: "Sala atualizada com sucesso" });
    });
});

// DELETE (soft delete)
router.delete("/:id", (req, res) => {
    SalaDeAula.softDelete(req.params.id, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.changes === 0) return res.status(404).json({ message: "Sala não encontrada" });
        res.json({ message: "Sala removida com sucesso (soft delete)" });
    });
});

module.exports = router;
