
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// ===================================
// IMPORTAR CONEXIÓN A MYSQL
// ===================================
const conexion = require("./config/db");

// ===================================
// IMPORTAR RUTAS
// ===================================
const vehiculosRoutes = require("./routes/vehiculos");
const compradoresRoutes = require("./routes/compradores");

// ===================================
// CREAR APLICACIÓN
// ===================================
const app = express();

// ===================================
// CONFIGURAR MIDDLEWARES
// ===================================
app.use(cors());
app.use(express.json());

// ===================================
// RUTA PRINCIPAL
// ===================================
app.get("/", (req, res) => {
  res.status(200).json({
    mensaje: "Backend de FORD funcionando correctamente"
  });
});

// ===================================
// RUTAS DE LA API
// ===================================
app.use("/vehiculos", vehiculosRoutes);
app.use("/compradores", compradoresRoutes);

// ===================================
// RUTA NO ENCONTRADA
// ===================================
app.use((req, res) => {
  res.status(404).json({
    mensaje: "Ruta no encontrada"
  });
});

// ===================================
// MANEJO DE ERRORES
// ===================================
app.use((error, req, res, next) => {
  console.error("Error del servidor:", error);

  res.status(500).json({
    mensaje: "Error interno del servidor"
  });
});

// ===================================
// PUERTO DEL SERVIDOR
// ===================================
const PORT = process.env.PORT || 3001;

// ===================================
// INICIAR SERVIDOR
// ===================================
app.listen(PORT, () => {
  console.log("================================");
  console.log("       BACKEND FORD INICIADO");
  console.log(` Servidor: http://localhost:${PORT}`);
  console.log(` Vehículos: http://localhost:${PORT}/vehiculos`);
  console.log(` Compradores: http://localhost:${PORT}/compradores`);
  console.log("================================");
});
