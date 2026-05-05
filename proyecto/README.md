# Formulario de Registro — React + Node.js + MySQL

## Estructura del proyecto

```
proyecto/
├── backend/
│   ├── server.js           ← Servidor Express principal
│   ├── db.js               ← Conexión y configuración MySQL
│   ├── .env                ← Tus credenciales (editar esto)
│   ├── package.json
│   └── routes/
│       └── usuarios.js     ← Endpoints REST
└── frontend/
    ├── index.html          ← HTML base
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── main.jsx        ← Punto de entrada React
        ├── App.jsx         ← Componente raíz
        ├── components/
        │   ├── FormularioRegistro.jsx  ← Formulario principal
        │   ├── CampoInput.jsx          ← Campo reutilizable
        │   └── ResumenUsuarios.jsx     ← Tabla en tiempo real
        ├── hooks/
        │   └── useFormulario.js        ← Estado y validaciones
        └── styles/
            ├── global.css      ← Variables CSS y base
            ├── formulario.css  ← Estilos del formulario
            └── resumen.css     ← Estilos de la tabla
```

---

## Paso 1 — Configurar MySQL

Abre tu cliente MySQL y ejecuta:

```sql
CREATE DATABASE IF NOT EXISTS registro_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

La tabla `usuarios` se crea automáticamente al iniciar el backend.

---

## Paso 2 — Configurar el backend

1. Abre `backend/.env` y pon tus credenciales:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password_real
DB_NAME=registro_db
DB_PORT=3306
PORT=4000
```

2. Instala dependencias e inicia:

```bash
cd backend
npm install
npm run dev
```

Deberías ver:
```
✅ Tabla usuarios lista
🚀 Servidor corriendo en http://localhost:4000
```

---

## Paso 3 — Iniciar el frontend

Abre otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Abre tu navegador en: **http://localhost:5173**

---

## Endpoints disponibles

| Método | Ruta               | Descripción              |
|--------|--------------------|--------------------------|
| POST   | /api/usuarios      | Registrar usuario        |
| GET    | /api/usuarios      | Listar todos los usuarios|
| DELETE | /api/usuarios/:id  | Eliminar usuario por ID  |
| GET    | /api/health        | Verificar estado del API |

---

## Tecnologías

- **Frontend**: React 18, Vite, CSS Modules
- **Backend**: Node.js, Express, bcryptjs
- **Base de datos**: MySQL 8 (vía mysql2)
- **Tiempo real**: Polling automático cada 3 segundos
