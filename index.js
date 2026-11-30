const express = require('express');
const mysql = require('mysql');
const app = express();

// Conexion a la base de datos (la contraseña va en una variable de entorno, no en el codigo)
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'laboratorio',
  password: process.env.DB_PASSWORD,
  database: 'laboratorio'
});

app.get('/', (req, res) => {
  res.json({ mensaje: 'Hola, mundo seguro' });
});

app.get('/usuario/:id', (req, res) => {
  // ✅ SEGURO: usar parámetros de query (placeholder)
  const userId = parseInt(req.params.id, 10);
  if (isNaN(userId)) {
    return res.status(400).json({ error: 'ID inválido' });
  }
  const query = "SELECT * FROM usuarios WHERE id = ?";
  connection.query(query, [userId], (error, resultados) => {
    if (error) {
      return res.status(500).json({ error: 'Error en la base de datos' });
    }
    res.json(resultados);
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
});
