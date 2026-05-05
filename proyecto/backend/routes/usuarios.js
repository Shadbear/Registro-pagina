// routes/usuarios.js — Endpoints REST para usuarios
const express = require('express');
const bcrypt  = require('bcryptjs');
const { pool } = require('../db');

const router = express.Router();

// POST /api/usuarios — Registrar usuario
router.post('/', async (req, res) => {
  const { nombre, correo, contrasena, edad } = req.body;

  // Validaciones del lado servidor
  if (!nombre || nombre.trim().length < 3)
    return res.status(400).json({ error: 'Nombre debe tener mínimo 3 caracteres.' });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!correo || !emailRegex.test(correo))
    return res.status(400).json({ error: 'Correo no válido.' });

  if (!contrasena || contrasena.length < 6)
    return res.status(400).json({ error: 'Contraseña debe tener mínimo 6 caracteres.' });

  if (!edad || parseInt(edad) < 18)
    return res.status(400).json({ error: 'Debes tener al menos 18 años.' });

  try {
    // Verificar correo duplicado
    const [existe] = await pool.execute(
      'SELECT id FROM usuarios WHERE correo = ?', [correo]
    );
    if (existe.length > 0)
      return res.status(409).json({ error: 'Este correo ya está registrado.' });

    // Hashear contraseña
    const hash = await bcrypt.hash(contrasena, 10);

    // Insertar en DB
    const [result] = await pool.execute(
      'INSERT INTO usuarios (nombre, correo, contrasena, edad) VALUES (?, ?, ?, ?)',
      [nombre.trim(), correo.trim(), hash, parseInt(edad)]
    );

    res.status(201).json({
      mensaje: 'Usuario registrado correctamente.',
      usuario: {
        id:     result.insertId,
        nombre: nombre.trim(),
        correo: correo.trim(),
        edad:   parseInt(edad),
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
});

// GET /api/usuarios — Listar todos los usuarios (tiempo real con polling)
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, nombre, correo, edad, creado_en FROM usuarios ORDER BY creado_en DESC'
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener usuarios.' });
  }
});

// DELETE /api/usuarios/:id — Eliminar usuario
router.delete('/:id', async (req, res) => {
  try {
    await pool.execute('DELETE FROM usuarios WHERE id = ?', [req.params.id]);
    res.json({ mensaje: 'Usuario eliminado.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar usuario.' });
  }
});

module.exports = router;
