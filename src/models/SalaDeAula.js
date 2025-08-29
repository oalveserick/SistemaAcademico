const db = require("../db");

class SalaDeAula {
    static getAll(callback) {
        db.all("SELECT * FROM salasdeaula WHERE removido = 0", [], callback);
    }

    static getById(id, callback) {
        db.get("SELECT * FROM salasdeaula WHERE salasdeaulaid = ? AND removido = 0", [id], callback);
    }

    static insert(descricao, localizacao, capacidade, callback) {
        db.run(
            "INSERT INTO salasdeaula (descricao, localizacao, capacidade, removido) VALUES (?, ?, ?, 0)",
            [descricao, localizacao, capacidade],
            function (err) {
                callback(err, { id: this.lastID });
            }
        );
    }

    static update(id, descricao, localizacao, capacidade, callback) {
        db.run(
            "UPDATE salasdeaula SET descricao = ?, localizacao = ?, capacidade = ? WHERE salasdeaulaid = ? AND removido = 0",
            [descricao, localizacao, capacidade, id],
            function (err) {
                callback(err, { changes: this.changes });
            }
        );
    }

    static softDelete(id, callback) {
        db.run(
            "UPDATE salasdeaula SET removido = 1 WHERE salasdeaulaid = ?",
            [id],
            function (err) {
                callback(err, { changes: this.changes });
            }
        );
    }
}

module.exports = SalaDeAula;
