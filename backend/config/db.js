
const mysql = require("mysql2");

const conexion = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT) || 4000,

    // Conexión segura con TiDB Cloud
    ssl: {
        minVersion: "TLSv1.2"
    }
});

conexion.connect((error) => {
    if (error) {
        console.error("Error al conectar con TiDB Cloud:", error.message);
        return;
    }

    console.log("Conexión segura a TiDB Cloud exitosa");
});

module.exports = conexion;
