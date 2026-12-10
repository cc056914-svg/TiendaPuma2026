
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR ARTICULOS
router.get("/", (req, res) => {
    const sql = `
        SELECT
            articulos.idarticulo,
            articulos.nombre,
            articulos.precio,
            articulos.idfabricante,
            proveedor.nombre AS fabricante
        FROM articulos
        LEFT JOIN proveedor
        ON articulos.idfabricante = proveedor.idfabricante
    `;

    conexion.query(sql, (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al consultar artículos",
                error: error.message
            });
        }

        res.json(resultados);
    });
});

// AGREGAR ARTICULO
router.post("/", (req, res) => {
    const { nombre, precio, idfabricante } = req.body;

    const sql = `
        INSERT INTO articulos (nombre, precio, idfabricante)
        VALUES (?, ?, ?)
    `;

    conexion.query(sql, [nombre, precio, idfabricante], (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al agregar artículo",
                error: error.message
            });
        }

        res.json({
            mensaje: "Artículo agregado correctamente",
            id: resultado.insertId
        });
    });
});

// ACTUALIZAR ARTICULO
router.put("/:id", (req, res) => {
    const { nombre, precio, idfabricante } = req.body;

    const sql = `
        UPDATE articulos
        SET nombre = ?, precio = ?, idfabricante = ?
        WHERE idarticulo = ?
    `;

    conexion.query(sql, [nombre, precio, idfabricante, req.params.id], (error) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al actualizar artículo",
                error: error.message
            });
        }

        res.json({
            mensaje: "Artículo actualizado correctamente"
        });
    });
});

// ELIMINAR ARTICULO
router.delete("/:id", (req, res) => {
    const sql = "DELETE FROM articulos WHERE idarticulo = ?";

    conexion.query(sql, [req.params.id], (error) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al eliminar artículo",
                error: error.message
            });
        }

        res.json({
            mensaje: "Artículo eliminado correctamente"
        });
    });
});

module.exports = router;
