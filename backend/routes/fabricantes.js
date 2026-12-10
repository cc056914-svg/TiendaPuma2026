
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR FABRICANTES
router.get("/", (req, res) => {
    conexion.query("SELECT * FROM proveedor", (error, resultados) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        res.json(resultados);
    });
});

// AGREGAR FABRICANTE
router.post("/", (req, res) => {
    const { nombre, pais, fecha_fundacion } = req.body;

    const sql = `
        INSERT INTO proveedor (nombre, pais, fecha_fundacion)
        VALUES (?, ?, ?)
    `;

    conexion.query(
        sql,
        [nombre, pais, fecha_fundacion || null],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }

            res.json({
                mensaje: "Fabricante agregado correctamente",
                id: resultado.insertId
            });
        }
    );
});

// ACTUALIZAR FABRICANTE
router.put("/:id", (req, res) => {
    const { nombre, pais, fecha_fundacion } = req.body;

    const sql = `
        UPDATE proveedor
        SET nombre = ?, pais = ?, fecha_fundacion = ?
        WHERE idfabricante = ?
    `;

    conexion.query(
        sql,
        [nombre, pais, fecha_fundacion || null, req.params.id],
        (error) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }

            res.json({ mensaje: "Fabricante actualizado correctamente" });
        }
    );
});

// ELIMINAR FABRICANTE
router.delete("/:id", (req, res) => {
    conexion.query(
        "DELETE FROM proveedor WHERE idfabricante = ?",
        [req.params.id],
        (error) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }

            res.json({ mensaje: "Fabricante eliminado correctamente" });
        }
    );
});

module.exports = router;
