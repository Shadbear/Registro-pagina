// components/FormularioRegistro.jsx — Formulario de registro principal
import React from 'react';
import CampoInput from './CampoInput';
import { useFormulario, calcularFortaleza } from '../hooks/useFormulario';
import '../styles/formulario.css';

// Subcomponente: barra de fortaleza de contraseña
function BarraFortaleza({ password }) {
  const nivel = calcularFortaleza(password);
  if (!password) return null;

  const etiquetas = { debil: 'Débil', media: 'Media', fuerte: 'Fuerte' };
  const segmentos = ['debil', 'media', 'fuerte'];
  const activos   = { debil: 1, media: 2, fuerte: 3 };

  return (
    <>
      <div className="strength-bar">
        {segmentos.map((s, i) => (
          <div
            key={s}
            className={`strength-bar-segment ${i < activos[nivel] ? nivel : ''}`}
          />
        ))}
      </div>
      <div className={`strength-label ${nivel}`}>
        Fortaleza: {etiquetas[nivel]}
      </div>
    </>
  );
}

// Subcomponente: panel de éxito tras el envío
function PanelExito({ usuario, onReset }) {
  return (
    <div className="success-panel">
      <div className="success-icon">✓</div>
      <div className="success-title">¡Registro exitoso!</div>
      <div className="success-sub">Resumen de tus datos registrados</div>

      <div>
        {[
          ['Nombre', usuario.nombre],
          ['Correo', usuario.correo],
          ['Edad',   usuario.edad + ' años'],
          ['Estado', 'Guardado en MySQL ✓'],
        ].map(([k, v]) => (
          <div className="summary-row" key={k}>
            <span className="summary-key">{k}</span>
            <span className="summary-val">{v}</span>
          </div>
        ))}
      </div>

      <button className="btn-reset" onClick={onReset}>
        Registrar otro usuario
      </button>
    </div>
  );
}

// Componente principal
export default function FormularioRegistro({ onUsuarioRegistrado }) {
  const {
    fields,
    errorVisible,
    esValido,
    cargando,
    errorGlobal,
    enviado,
    handleChange,
    handleBlur,
    handleSubmit,
    resetEnviado,
  } = useFormulario();

  const charCount = fields.contrasena.length;

  const submit = () => handleSubmit((usuario) => {
    onUsuarioRegistrado && onUsuarioRegistrado(usuario);
  });

  return (
    <div className="form-wrapper">
      <div className="form-header">
        <div className="form-logo">
          <div className="form-logo-dot" />
          <span className="form-logo-text">Plataforma</span>
        </div>
        <h1>Crear cuenta</h1>
        <p>Completa el formulario para registrarte</p>
      </div>

      <div className="form-card">
        {enviado ? (
          <PanelExito usuario={enviado} onReset={resetEnviado} />
        ) : (
          <>
            <CampoInput
              id="nombre"
              label="Nombre completo"
              value={fields.nombre}
              placeholder="Tu nombre completo"
              onChange={handleChange}
              onBlur={handleBlur}
              error={errorVisible('nombre')}
            />

            <CampoInput
              id="correo"
              label="Correo electrónico"
              type="email"
              value={fields.correo}
              placeholder="correo@ejemplo.com"
              onChange={handleChange}
              onBlur={handleBlur}
              error={errorVisible('correo')}
            />

            <CampoInput
              id="contrasena"
              label="Contraseña"
              type="password"
              value={fields.contrasena}
              placeholder="Mínimo 6 caracteres"
              onChange={handleChange}
              onBlur={handleBlur}
              error={errorVisible('contrasena')}
              extra={{
                labelSlot: (
                  <span className="char-count">{charCount} caracteres</span>
                ),
                belowSlot: <BarraFortaleza password={fields.contrasena} />,
              }}
            />

            <CampoInput
              id="confirmar"
              label="Confirmar contraseña"
              type="password"
              value={fields.confirmar}
              placeholder="Repite tu contraseña"
              onChange={handleChange}
              onBlur={handleBlur}
              error={errorVisible('confirmar')}
            />

            <CampoInput
              id="edad"
              label="Edad"
              type="number"
              value={fields.edad}
              placeholder="Tu edad"
              onChange={handleChange}
              onBlur={handleBlur}
              error={errorVisible('edad')}
            />

            <div className="divider" />

            {/* Checkbox términos */}
            <div className="checkbox-field">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={fields.terminos}
                  onChange={e => handleChange('terminos', e.target.checked)}
                />
                <span>
                  Acepto los <a href="#">términos y condiciones</a> y la política de privacidad.
                </span>
              </label>
              {errorVisible('terminos') && (
                <div className="field-error" role="alert">
                  ⚠ {errorVisible('terminos')}
                </div>
              )}
            </div>

            <button
              className="btn-submit"
              onClick={submit}
              disabled={cargando}
            >
              {cargando ? (
                <>
                  <span className="spinner" />
                  Registrando...
                </>
              ) : 'Registrarme'}
            </button>

            {errorGlobal && (
              <div className="global-error" role="alert">
                {errorGlobal}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
