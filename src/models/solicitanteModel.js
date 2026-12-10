const db = require("../config/database");

class solicitanteModel {
    static async findAll() {
        const [rows] = await db.query(
            "SELECT id, nome, email, setor FROM tb_solicitantes ORDER BY id ASC"
        );
        return rows;
    }

    static async findById(id) {
        const [rows] = await db.query(
            "SELECT id, nome, email, setor FROM tb_solicitantes WHERE id = ?",
            [id]
        );
        return rows[0];
    }

    static async create({ nome, email, setor }) {
        const [result] = await db.query(
            "INSERT INTO tb_solicitantes (nome, email, setor) VALUES (?, ?, ?)",
            [nome, email, setor]
        );
        return result.insertId;
    }

    static async update(id, { nome, email, setor }) {
        const [result] = await db.query(
            "UPDATE tb_solicitantes SET nome = ?, email = ?, setor = ? WHERE id = ?",
            [nome, email, setor, id]
        );
        return result.affectedRows;
    }

    static async countChamados(id) {
        const [rows] = await db.query(
            "SELECT COUNT(*) AS total FROM tb_chamados WHERE solicitante_id = ?",
            [id]
        );
        return rows[0].total;
    }

    static async countUsuarios(id) {
        const [rows] = await db.query(
            "SELECT COUNT(*) AS total FROM tb_usuarios WHERE solicitante_id = ?",
            [id]
        );
        return rows[0].total;
    }

    static async delete(id) {
        const [result] = await db.query(
            "DELETE FROM tb_solicitantes WHERE id = ?",
            [id]
        );
        return result.affectedRows;
    }
}

module.exports = solicitanteModel;
