import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { direccion, navegar } from "./navegacion.ts";

/** Enlace interno: cambia de página sin recargar; con Ctrl o el botón central se abre aparte. */
export function Enlace({ ruta, alPulsar, ...resto }: AnchorHTMLAttributes<HTMLAnchorElement> & { ruta: string; alPulsar?: () => void }) {
  const pulsar = (e: MouseEvent) => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (alPulsar) return alPulsar();
    navegar(ruta);
    window.scrollTo(0, 0);
  };
  return <a {...resto} href={direccion(ruta)} onClick={pulsar} />;
}
