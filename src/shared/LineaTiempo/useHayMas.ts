import { useEffect, useState, type RefObject } from "react";

/** Dice si quedan gobiernos fuera de la vista a cada lado, y desplaza hacia ellos. */
export function useHayMas(lista: RefObject<HTMLElement | null>, hay: boolean) {
  const [lados, setLados] = useState({ antes: false, despues: false });
  useEffect(() => {
    const el = lista.current;
    if (!el) return;
    const medir = () => {
      const antes = el.scrollLeft > 4;
      const despues = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
      setLados((l) => (l.antes === antes && l.despues === despues ? l : { antes, despues }));
    };
    const observador = new ResizeObserver(medir);
    observador.observe(el);
    el.addEventListener("scroll", medir, { passive: true });
    return () => { observador.disconnect(); el.removeEventListener("scroll", medir); };
  }, [lista, hay]);
  const mover = (sentido: 1 | -1) => {
    const el = lista.current;
    el?.scrollBy({ left: sentido * el.clientWidth * 0.7, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return { ...lados, mover };
}
