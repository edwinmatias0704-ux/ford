
const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

const conexion = mysql.createConnection({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 10197),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: "defaultdb",

  ssl: {
    ca: fs.readFileSync(
      path.join(__dirname, "..", "ca.pem")
    ),
    rejectUnauthorized: true
  },

  connectTimeout: 20000
});

conexion.connect((error) => {
  if (error) {
    console.error("ERROR MYSQL:", error.code, error.message);
  } else {
    console.log("CONEXION A MYSQL EXITOSA");

    conexion.query(
      "SELECT DATABASE() AS base",
      (err, results) => {
        if (err) {
          console.error(err.message);
        } else {
          console.log("BASE CONECTADA:", results[0].base);
        }
      }
    );
  }
});

module.exports = conexion;
