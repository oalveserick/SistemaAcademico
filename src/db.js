const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./salas.db", (err) => {
    if (err) {
        console.error("Erro ao conectar ao banco:", err.message);
    } else {
        console.log("Banco de dados conectado com sucesso!");
    }
});

// Criação da tabela se não existir
db.serialize(() => {
    db.run(`
    CREATE TABLE IF NOT EXISTS salasdeaula (
      salasdeaulaid INTEGER PRIMARY KEY AUTOINCREMENT,
      descricao TEXT NOT NULL,
      localizacao TEXT NOT NULL,
      capacidade INTEGER NOT NULL,
      removido BOOLEAN DEFAULT 0
    )
  `);

    // Inserir dados iniciais (somente se estiver vazio)
    db.get("SELECT COUNT(*) as total FROM salasdeaula", (err, row) => {
        if (err) {
            console.error("Erro ao verificar tabela:", err.message);
        } else if (row.total === 0) {
            console.log("Tabela vazia. Inserindo dados iniciais...");
            const stmt = db.prepare("INSERT INTO salasdeaula (descricao, localizacao, capacidade, removido) VALUES (?, ?, ?, 0)");

            stmt.run("Laboratório 101", "Bloco A", 40);
            stmt.run("Sala de Matemática", "Bloco B", 30);
            stmt.run("Auditório", "Bloco Central", 100);

            stmt.finalize();
        }
    });
});

module.exports = db;
