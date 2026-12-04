import { useEffect, useState, type RefObject } from "react";

/** Fecha (`data-fecha`) del primer elemento visible bajo la línea de tiempo. */
export function useFechaVisible(linea: RefObject<HTMLElement | null>): string | null {
  const [fecha, setFecha] = useState<string | null>(null);
  useEffect(() => {
    let pendiente = 0;
    const medir = () => {
      pendiente = 0;
      // Manda el primer elemento que asoma por debajo de la línea; lo que queda tapado no cuenta.
      const limite = (linea.current?.getBoundingClientRect().bottom ?? 0) + 40;
      let actual: string | null = null;
      for (const el of document.querySelectorAll<HTMLElement>("[data-fecha]")) {
        actual = el.dataset.fecha ?? actual;
        if (el.getBoundingClientRect().bottom > limite) break;
      }
      setFecha(actual);
    };
    const programar = () => { pendiente ||= requestAnimationFrame(medir); };
    // La lista cambia al filtrar o al cargar más: se vuelve a medir.
    const cambios = new MutationObserver(programar);
    cambios.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", programar, { passive: true });
    window.addEventListener("resize", programar);
    programar();
    return () => {
      cancelAnimationFrame(pendiente);
      cambios.disconnect();
      window.removeEventListener("scroll", programar);
      window.removeEventListener("resize", programar);
    };
  }, [linea]);
  return fecha;
}
