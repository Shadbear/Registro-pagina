// server.js — Servidor Express principal
require('dotenv').config();
const express    = require('express');
const cors       = require('cors');
const { inicializarDB } = require('./db');
const usuariosRouter   = require('./routes/usuarios');

const app  = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors({ origin: 'http://localhost:5173' })); // Puerto de Vite
app.use(express.json());

// Rutas
app.use('/api/usuarios', usuariosRouter);

// Health check
app.get('/api/health', (req, res) => res.json({ estado: 'ok' }));

// Iniciar servidor
inicializarDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Error conectando a la base de datos:', err.message);
    process.exit(1);
  });
