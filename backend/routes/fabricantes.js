
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR FABRICANTES
router.get("/", (req, res) => {
    const sql = `
        SELECT
            id AS idfabricante,
            nombre,
            telefono,
            correo,
            direccion
        FROM proveedores
    `;

    conexion.query(sql, (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al consultar fabricantes",
                error: error.message
            });
        }

        res.json(resultados);
    });
});

// AGREGAR FABRICANTE
router.post("/", (req, res) => {
    const { nombre, telefono, correo, direccion } = req.body;

    const sql = `
        INSERT INTO proveedores
        (nombre, telefono, correo, direccion)
        VALUES (?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [nombre, telefono || null, correo || null, direccion || null],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al agregar fabricante",
                    error: error.message
                });
            }

            res.status(201).json({
                mensaje: "Fabricante agregado correctamente",
                id: resultado.insertId
            });
        }
    );
});

// ACTUALIZAR FABRICANTE
router.put("/:id", (req, res) => {
    const { nombre, telefono, correo, direccion } = req.body;

    const sql = `
        UPDATE proveedores
        SET nombre = ?,
            telefono = ?,
            correo = ?,
            direccion = ?
        WHERE id = ?
    `;

    conexion.query(
        sql,
        [nombre, telefono || null, correo || null, direccion || null, req.params.id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al actualizar fabricante",
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "Fabricante no encontrado"
                });
            }

            res.json({
                mensaje: "Fabricante actualizado correctamente"
            });
        }
    );
});

// ELIMINAR FABRICANTE
router.delete("/:id", (req, res) => {
    const sql = "DELETE FROM proveedores WHERE id = ?";

    conexion.query(sql, [req.params.id], (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al eliminar fabricante",
                error: error.message
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Fabricante no encontrado"
            });
        }

        res.json({
            mensaje: "Fabricante eliminado correctamente"
        });
    });
});

module.exports = router;
