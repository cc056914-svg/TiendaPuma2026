
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR ARTICULOS
router.get("/", (req, res) => {
    const sql = `
        SELECT
            articulos.id AS idarticulo,
            articulos.nombre,
            articulos.descripcion,
            articulos.precio,
            articulos.stock,
            articulos.proveedor_id AS idfabricante,
            proveedores.nombre AS fabricante
        FROM articulos
        LEFT JOIN proveedores
        ON articulos.proveedor_id = proveedores.id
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
    const { nombre, precio, idfabricante, descripcion, stock } = req.body;

    const sql = `
        INSERT INTO articulos
        (nombre, precio, proveedor_id, descripcion, stock)
        VALUES (?, ?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [nombre, precio, idfabricante || null, descripcion || null, stock ?? 0],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al agregar artículo",
                    error: error.message
                });
            }

            res.status(201).json({
                mensaje: "Artículo agregado correctamente",
                id: resultado.insertId
            });
        }
    );
});

// ACTUALIZAR ARTICULO
router.put("/:id", (req, res) => {
    const { nombre, precio, idfabricante, descripcion, stock } = req.body;

    const sql = `
        UPDATE articulos
        SET nombre = ?,
            precio = ?,
            proveedor_id = ?,
            descripcion = ?,
            stock = ?
        WHERE id = ?
    `;

    conexion.query(
        sql,
        [nombre, precio, idfabricante || null, descripcion || null, stock ?? 0, req.params.id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al actualizar artículo",
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "Artículo no encontrado"
                });
            }

            res.json({
                mensaje: "Artículo actualizado correctamente"
            });
        }
    );
});

// ELIMINAR ARTICULO
router.delete("/:id", (req, res) => {
    const sql = "DELETE FROM articulos WHERE id = ?";

    conexion.query(sql, [req.params.id], (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al eliminar artículo",
                error: error.message
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Artículo no encontrado"
            });
        }

        res.json({
            mensaje: "Artículo eliminado correctamente"
        });
    });
});

module.exports = router;
