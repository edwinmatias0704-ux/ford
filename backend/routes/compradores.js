
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// ===================================
// CONSULTAR TODOS LOS COMPRADORES
// ===================================
router.get("/", (req, res) => {
  const sql = `
    SELECT
      idcomprador,
      nombre,
      apellido,
      correo,
      telefono,
      fecha_registro
    FROM compradores
    ORDER BY fecha_registro DESC
  `;

  conexion.query(sql, (error, resultados) => {
    if (error) {
      console.error("Error al consultar compradores:", error);
      return res.status(500).json({
        mensaje: "Error al consultar los compradores"
      });
    }

    res.status(200).json(resultados);
  });
});

// ===================================
// REGISTRAR UN COMPRADOR
// ===================================
router.post("/", (req, res) => {
  const { nombre, apellido, correo, telefono } = req.body;

  if (!nombre || !apellido || !correo || !telefono) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios"
    });
  }

  const sql = `
    INSERT INTO compradores
    (nombre, apellido, correo, telefono)
    VALUES (?, ?, ?, ?)
  `;

  conexion.query(
    sql,
    [nombre, apellido, correo, telefono],
    (error, resultado) => {
      if (error) {
        console.error("Error al registrar comprador:", error);
        return res.status(500).json({
          mensaje: "Error al registrar el comprador"
        });
      }

      res.status(201).json({
        mensaje: "Comprador registrado correctamente",
        id: resultado.insertId
      });
    }
  );
});

// ===================================
// ACTUALIZAR UN COMPRADOR
// ===================================
router.put("/:id", (req, res) => {
  const { nombre, apellido, correo, telefono } = req.body;
  const { id } = req.params;

  if (!nombre || !apellido || !correo || !telefono) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios"
    });
  }

  const sql = `
    UPDATE compradores
    SET nombre = ?,
        apellido = ?,
        correo = ?,
        telefono = ?
    WHERE idcomprador = ?
  `;

  conexion.query(
    sql,
    [nombre, apellido, correo, telefono, id],
    (error, resultado) => {
      if (error) {
        console.error("Error al actualizar comprador:", error);
        return res.status(500).json({
          mensaje: "Error al actualizar el comprador"
        });
      }

      if (resultado.affectedRows === 0) {
        return res.status(404).json({
          mensaje: "Comprador no encontrado"
        });
      }

      res.status(200).json({
        mensaje: "Comprador actualizado correctamente"
      });
    }
  );
});

// ===================================
// ELIMINAR UN COMPRADOR
// ===================================
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM compradores WHERE idcomprador = ?";

  conexion.query(sql, [id], (error, resultado) => {
    if (error) {
      console.error("Error al eliminar comprador:", error);
      return res.status(500).json({
        mensaje: "Error al eliminar el comprador. Comprueba si tiene vehículos relacionados."
      });
    }

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "Comprador no encontrado"
      });
    }

    res.status(200).json({
      mensaje: "Comprador eliminado correctamente"
    });
  });
});

module.exports = router;
