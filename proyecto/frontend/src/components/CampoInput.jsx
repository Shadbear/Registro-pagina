// components/CampoInput.jsx — Campo de formulario reutilizable
import React from 'react';

export default function CampoInput({
  id,
  label,
  type = 'text',
  value,
  placeholder,
  onChange,
  onBlur,
  error,
  extra, // slot para contenido adicional (barra de fortaleza, contador, etc.)
}) {
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
        {extra?.labelSlot && extra.labelSlot}
      </label>

      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={e => onChange(id, type === 'checkbox' ? e.target.checked : e.target.value)}
        onBlur={() => onBlur && onBlur(id)}
        className={error ? 'input-error' : ''}
        autoComplete="off"
      />

      {extra?.belowSlot && extra.belowSlot}

      {error && (
        <div className="field-error" role="alert">
          ⚠ {error}
        </div>
      )}
    </div>
  );
}
