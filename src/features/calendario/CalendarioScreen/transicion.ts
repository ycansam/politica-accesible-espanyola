import { flushSync } from "react-dom";

export type Movimiento = "alejar" | "acercar" | "anterior" | "siguiente";

/** Aplica el cambio animando de lo que se veía a lo nuevo, si el navegador sabe y se admite movimiento. */
export function conTransicion(movimiento: Movimiento, cambio: () => void): void {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return cambio();
  document.documentElement.dataset.movimiento = movimiento;
  document.startViewTransition(() => flushSync(cambio));
}
