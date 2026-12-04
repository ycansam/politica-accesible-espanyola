import { useEffect, type RefObject } from "react";

/** Si la línea no cabe entera, la desplaza en horizontal para que el mandato actual quede a la vista. */
export function useVerActual(linea: RefObject<HTMLElement | null>, actual: string | undefined) {
  useEffect(() => {
    const boton = linea.current?.querySelector<HTMLElement>("[aria-current]");
    const carril = linea.current?.querySelector<HTMLElement>(":scope > ol");
    if (!boton || !carril) return;
    const hueco = boton.getBoundingClientRect(), marco = carril.getBoundingClientRect();
    if (hueco.left < marco.left || hueco.right > marco.right) carril.scrollBy({ left: hueco.left - marco.left - marco.width / 3 });
  }, [linea, actual]);
}
