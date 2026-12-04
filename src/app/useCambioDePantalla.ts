import { useEffect, useRef } from "react";

const SITIO = "PoliticAAAE";

/** Cada sección tiene su título y, al cambiar, el lector de pantalla y el teclado empiezan por su contenido. */
export function useCambioDePantalla(pantalla: string, nombre: string) {
  const principal = useRef<HTMLElement>(null);
  const anterior = useRef(pantalla);
  useEffect(() => {
    document.title = pantalla === "inicio" ? `${SITIO} · Leyes y votaciones de España, en claro` : `${nombre} · ${SITIO}`;
    // Al entrar en la web no se toca el foco.
    if (anterior.current !== pantalla) principal.current?.focus({ preventScroll: true });
    anterior.current = pantalla;
  }, [pantalla, nombre]);
  return principal;
}
