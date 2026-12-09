
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// ===================================
// CONSULTAR VEHICULOS
// ===================================
router.get("/", (req, res) => {

  conexion.query(
    "SELECT * FROM vehiculos",
    (error, resultados) => {

      if (error) {
        return res.status(500).json({
          mensaje: "Error al consultar los vehículos",
          error: error.sqlMessage
        });
      }

      res.json(resultados);
    }
  );

});

// ===================================
// REGISTRAR VEHICULO
// ===================================
router.post("/", (req, res) => {

  const { marca, año, precio, color, idcomprador } = req.body;

  const sql = `
    INSERT INTO vehiculos
    (marca, año, precio, color, idcomprador)
    VALUES (?, ?, ?, ?, ?)
  `;

  conexion.query(
    sql,
    [marca, año, precio, color, idcomprador || null],
    (error, resultado) => {

      if (error) {
        return res.status(500).json({
          mensaje: "No se pudo guardar el vehículo",
          error: error.sqlMessage
        });
      }

      res.json({
        mensaje: "Vehículo registrado correctamente",
        id: resultado.insertId
      });

    }
  );

});

// ===================================
// ACTUALIZAR VEHICULO
// ===================================
// ===================================
// ACTUALIZAR VEHICULO
// ===================================
router.put("/:id", (req, res) => {

  const { marca, año, precio, color, idcomprador } = req.body;
  const { id } = req.params;

  const sql = `
    UPDATE vehiculos
    SET marca = ?,
        \`año\` = ?,
        precio = ?,
        color = ?,
        idcomprador = ?
    WHERE idvehiculo = ?
  `;

  const valores = [
    marca,
    año,
    precio,
    color || null,
    idcomprador === "" || idcomprador === null
      ? null
      : Number(idcomprador),
    Number(id)
  ];

  conexion.query(sql, valores, (error, resultado) => {

    if (error) {
      console.error("ERROR AL ACTUALIZAR:", error);

      return res.status(500).json({
        mensaje: "No se pudo actualizar el vehículo",
        error: error.sqlMessage
      });
    }

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "No se encontró el vehículo"
      });
    }

    res.json({
      mensaje: "Vehículo actualizado correctamente"
    });

  });

});

// ===================================
// ELIMINAR VEHICULO
// ===================================
router.delete("/:id", (req, res) => {

  const { id } = req.params;

  conexion.query(
    "DELETE FROM vehiculos WHERE idvehiculo = ?",
    [id],
    (error, resultado) => {

      if (error) {
        return res.status(500).json({
          mensaje: "No se pudo eliminar el vehículo",
          error: error.sqlMessage
        });
      }

      if (resultado.affectedRows === 0) {
        return res.status(404).json({
          mensaje: "No se encontró el vehículo"
        });
      }

      res.json({
        mensaje: "Vehículo eliminado correctamente"
      });

    }
  );

});

module.exports = router;
