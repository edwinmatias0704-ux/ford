
const mysql = require("mysql2");

// ===================================
// VERIFICAR VARIABLES DE ENTORNO
// ===================================
console.log("===== CONFIGURACION MYSQL =====");

console.log("HOST:", process.env.DB_HOST);
console.log("PORT:", process.env.DB_PORT);
console.log("DATABASE:", process.env.DB_NAME);
console.log("USER:", process.env.DB_USER);
console.log("PASSWORD:", process.env.DB_PASSWORD ? "CONFIGURADA" : "FALTA");

// ===================================
// CONEXION A AIVEN
// ===================================
const conexion = mysql.createConnection({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: {
    rejectUnauthorized: false
  },
  connectTimeout: 20000
});

// ===================================
// PROBAR CONEXION
// ===================================
conexion.connect((error) => {
  if (error) {
    console.error("ERROR MYSQL:", error.code, error.message);
  } else {
    console.log("CONEXION A MYSQL EXITOSA");

    conexion.query("SELECT DATABASE() AS base", (err, results) => {
      if (err) {
        console.error("ERROR CONSULTANDO BASE:", err.message);
      } else {
        console.log("BASE CONECTADA:", results[0].base);
      }
    });
  }
});

module.exports = conexion;
