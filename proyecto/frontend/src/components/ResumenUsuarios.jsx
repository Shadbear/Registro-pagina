// components/ResumenUsuarios.jsx — Lista de usuarios en tiempo real (polling cada 3s)
import React, { useState, useEffect, useCallback } from 'react';
import '../styles/resumen.css';

const API = 'http://localhost:4000/api/usuarios';

export default function ResumenUsuarios({ trigger }) {
  const [usuarios,  setUsuarios]  = useState([]);
  const [cargando,  setCargando]  = useState(true);
  const [error,     setError]     = useState('');
  const [nuevoId,   setNuevoId]   = useState(null);

  const fetchUsuarios = useCallback(async (silencioso = false) => {
    if (!silencioso) setCargando(true);
    try {
      const res  = await fetch(API);
      const data = await res.json();
      setUsuarios(data);
      setError('');
    } catch {
      setError('No se pudo conectar con el servidor.');
    } finally {
      setCargando(false);
    }
  }, []);

  // Carga inicial
  useEffect(() => { fetchUsuarios(); }, [fetchUsuarios]);

  // Polling cada 3 segundos
  useEffect(() => {
    const intervalo = setInterval(() => fetchUsuarios(true), 3000);
    return () => clearInterval(intervalo);
  }, [fetchUsuarios]);

  // Cuando se registra un nuevo usuario, refrescar y animarlo
  useEffect(() => {
    if (!trigger) return;
    fetchUsuarios(true);
    setNuevoId(trigger.id);
    const t = setTimeout(() => setNuevoId(null), 2000);
    return () => clearTimeout(t);
  }, [trigger, fetchUsuarios]);

  const eliminar = async (id) => {
    if (!confirm('¿Eliminar este usuario?')) return;
    try {
      await fetch(`${API}/${id}`, { method: 'DELETE' });
      setUsuarios(prev => prev.filter(u => u.id !== id));
    } catch {
      alert('Error al eliminar.');
    }
  };

  const formatearFecha = (str) => {
    const d = new Date(str);
    return d.toLocaleDateString('es-PE', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  return (
    <div className="resumen-wrapper">
      <div className="resumen-header">
        <div className="resumen-titulo">
          <div className="live-dot" />
          Usuarios registrados
        </div>
        <span className="resumen-count">{usuarios.length} en total</span>
      </div>

      <div className="tabla-container">
        {cargando ? (
          <div className="tabla-estado">
            <div className="tabla-spinner" />
            Cargando usuarios...
          </div>
        ) : error ? (
          <div className="tabla-estado" style={{ color: 'var(--danger)' }}>
            {error}
          </div>
        ) : usuarios.length === 0 ? (
          <div className="tabla-estado">
            Aún no hay usuarios registrados.
          </div>
        ) : (
          <table className="tabla-usuarios">
            <thead>
              <tr>
                <th>#</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Edad</th>
                <th>Registrado</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map(u => (
                <tr
                  key={u.id}
                  className={u.id === nuevoId ? 'fila-nueva' : ''}
                >
                  <td className="td-fecha">{u.id}</td>
                  <td className="td-nombre">{u.nombre}</td>
                  <td className="td-correo">{u.correo}</td>
                  <td className="td-edad">{u.edad}</td>
                  <td className="td-fecha">{formatearFecha(u.creado_en)}</td>
                  <td>
                    <button
                      className="btn-eliminar"
                      onClick={() => eliminar(u.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
