
const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./config/db");

const fabricantesRoutes = require("./routes/fabricantes");
const articulosRoutes = require("./routes/articulos");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend de Mi Tienda Puma funcionando correctamente");
});

// RUTAS DEL SISTEMA
app.use("/fabricantes", fabricantesRoutes);
app.use("/articulos", articulosRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
