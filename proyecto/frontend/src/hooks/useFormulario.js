// hooks/useFormulario.js — Lógica de estado y validación del formulario
import { useState, useCallback } from 'react';

const ESTADO_INICIAL = {
  nombre:     '',
  correo:     '',
  contrasena: '',
  confirmar:  '',
  edad:       '',
  terminos:   false,
};

// Función pura de validación
function validarCampos(fields) {
  const errores = {};

  if (!fields.nombre || fields.nombre.trim().length < 3)
    errores.nombre = 'Mínimo 3 caracteres.';

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!fields.correo || !emailRegex.test(fields.correo))
    errores.correo = 'Correo no válido.';

  if (!fields.contrasena || fields.contrasena.length < 6)
    errores.contrasena = 'Mínimo 6 caracteres.';

  if (fields.confirmar !== fields.contrasena)
    errores.confirmar = 'Las contraseñas no coinciden.';

  const edad = parseInt(fields.edad, 10);
  if (!fields.edad || isNaN(edad) || edad < 18)
    errores.edad = 'Debes tener al menos 18 años.';

  if (!fields.terminos)
    errores.terminos = 'Debes aceptar los términos.';

  return errores;
}

// Calcular fortaleza de contraseña
export function calcularFortaleza(password) {
  if (!password) return null;
  const len   = password.length;
  const tieneUpper  = /[A-Z]/.test(password);
  const tieneNumero = /[0-9]/.test(password);
  const tieneEspec  = /[^A-Za-z0-9]/.test(password);

  if (len < 6) return 'debil';
  if (len >= 10 && tieneUpper && tieneNumero && tieneEspec) return 'fuerte';
  if (len >= 8 && (tieneUpper || tieneNumero)) return 'media';
  return 'debil';
}

export function useFormulario() {
  const [fields,    setFields]    = useState(ESTADO_INICIAL);
  const [touched,   setTouched]   = useState({});
  const [cargando,  setCargando]  = useState(false);
  const [errorGlobal, setErrorGlobal] = useState('');
  const [enviado,   setEnviado]   = useState(null); // datos del usuario registrado

  const errores = validarCampos(fields);
  const esValido = Object.keys(errores).length === 0;

  // Actualizar un campo y marcarlo como tocado
  const handleChange = useCallback((campo, valor) => {
    setFields(prev => ({ ...prev, [campo]: valor }));
    setTouched(prev => ({ ...prev, [campo]: true }));
    setErrorGlobal('');
  }, []);

  // Marcar campo como tocado al salir
  const handleBlur = useCallback((campo) => {
    setTouched(prev => ({ ...prev, [campo]: true }));
  }, []);

  // Obtener error visible de un campo (solo si fue tocado o se intentó enviar)
  const errorVisible = useCallback((campo) => {
    return touched[campo] ? errores[campo] : undefined;
  }, [touched, errores]);

  // Enviar formulario a la API
  const handleSubmit = useCallback(async (onExito) => {
    // Marcar todos como tocados
    const todosLlamados = Object.keys(ESTADO_INICIAL).reduce(
      (acc, k) => ({ ...acc, [k]: true }), {}
    );
    setTouched(todosLlamados);

    if (!esValido) {
      setErrorGlobal('Corrige los errores antes de continuar.');
      return;
    }

    setCargando(true);
    setErrorGlobal('');

    try {
      const res = await fetch('http://localhost:4000/api/usuarios', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre:     fields.nombre.trim(),
          correo:     fields.correo.trim(),
          contrasena: fields.contrasena,
          edad:       parseInt(fields.edad, 10),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorGlobal(data.error || 'Error al registrar usuario.');
        return;
      }

      setEnviado(data.usuario);
      onExito && onExito(data.usuario);
      setFields(ESTADO_INICIAL);
      setTouched({});

    } catch {
      setErrorGlobal('No se pudo conectar con el servidor. Verifica que el backend esté corriendo.');
    } finally {
      setCargando(false);
    }
  }, [fields, esValido]);

  const resetEnviado = useCallback(() => setEnviado(null), []);

  return {
    fields,
    errores,
    errorVisible,
    esValido,
    cargando,
    errorGlobal,
    enviado,
    handleChange,
    handleBlur,
    handleSubmit,
    resetEnviado,
  };
}
