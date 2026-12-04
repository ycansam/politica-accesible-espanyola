import { useEffect, type RefObject } from "react";

/** Marca la lista mientras se desliza, para enseñar su barra solo entonces. */
export function useBarraAlDeslizar(lista: RefObject<HTMLElement | null>, hay: boolean): void {
  useEffect(() => {
    const el = lista.current;
    if (!el) return;
    let espera = 0;
    const alMover = () => {
      el.dataset.moviendo = "";
      window.clearTimeout(espera);
      espera = window.setTimeout(() => delete el.dataset.moviendo, 800);
    };
    el.addEventListener("scroll", alMover, { passive: true });
    return () => { el.removeEventListener("scroll", alMover); window.clearTimeout(espera); };
  }, [lista, hay]);
}
