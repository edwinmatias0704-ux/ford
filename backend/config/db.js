
const mysql = require("mysql2");

const conexion = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "ford"
});

conexion.connect((err) => {
  if (err) {
    console.error("Error al conectar con MySQL:", err.message);
    return;
  }

  console.log("Conexión a MySQL exitosa");
});

module.exports = conexion;
