// App.jsx — Componente raíz
import React, { useState } from 'react';
import FormularioRegistro from './components/FormularioRegistro';
import ResumenUsuarios    from './components/ResumenUsuarios';

export default function App() {
  // Guardamos el último usuario registrado para triggear la animación en la tabla
  const [ultimoUsuario, setUltimoUsuario] = useState(null);

  return (
    <>
      <FormularioRegistro onUsuarioRegistrado={setUltimoUsuario} />
      <ResumenUsuarios trigger={ultimoUsuario} />
    </>
  );
}
