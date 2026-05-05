// db.js — Conexión a MySQL
const mysql = require('mysql2/promise');

// Configuración del Pool de conexiones
const pool = mysql.createPool({
  host:     process.env.DB_HOST     || 'localhost',
  user:     process.env.DB_USER     || 'root',
  // Se cambia el || por una validación que permite el uso de "" (sin contraseña)
  password: process.env.DB_PASSWORD !== undefined ? process.env.DB_PASSWORD : '',
  database: process.env.DB_NAME     || 'registro_db',
  port:     process.env.DB_PORT     || 3306,
  waitForConnections: true,
  connectionLimit:    10,
  queueLimit:         0,
});

// Función para inicializar la base de datos y crear la tabla
async function inicializarDB() {
  let conn;
  try {
    conn = await pool.getConnection();
    console.log('📡 Conectado a la base de datos MySQL');

    await conn.execute(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id         INT AUTO_INCREMENT PRIMARY KEY,
        nombre     VARCHAR(100) NOT NULL,
        correo     VARCHAR(150) NOT NULL UNIQUE,
        contrasena VARCHAR(255) NOT NULL,
        edad       INT NOT NULL,
        creado_en  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    console.log('✅ Tabla "usuarios" verificada/creada con éxito');
  } catch (error) {
    console.error('❌ Error crítico al conectar o crear la tabla:');
    console.error(error.message);
    // No cerramos el proceso para que nodemon pueda reiniciarse cuando corrijas el .env
  } finally {
    if (conn) conn.release();
  }
}

module.exports = { pool, inicializarDB };