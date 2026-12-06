import { useState } from "react";

/** En pantallas anchas empieza abierto; en móvil, recogido para no tapar el contenido. Solo vive mientras la página está abierta. */
const empiezaAbierto = () => window.matchMedia("(min-width: 48rem)").matches;

export function useContacto() {
  const [abierto, setAbierto] = useState(empiezaAbierto);
  return { abierto, abrir: () => setAbierto(true), ocultar: () => setAbierto(false) };
}
