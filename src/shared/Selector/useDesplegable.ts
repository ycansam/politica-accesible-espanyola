import { useEffect, useRef, useState, type KeyboardEvent } from "react";

/** Abrir y cerrar una lista: se cierra al pulsar fuera o con Escape y se recorre con las flechas. */
export function useDesplegable() {
  const [abierto, setAbierto] = useState(false);
  const [arriba, setArriba] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const cerrar = () => { setAbierto(false); boton.current?.focus(); };

  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: PointerEvent) => !raiz.current?.contains(e.target as Node) && setAbierto(false);
    document.addEventListener("pointerdown", fuera);
    // La lista aún se está mostrando: el foco entra en el siguiente fotograma.
    const foco = requestAnimationFrame(() => raiz.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus());
    return () => { document.removeEventListener("pointerdown", fuera); cancelAnimationFrame(foco); };
  }, [abierto]);

  const teclas = (e: KeyboardEvent) => {
    if (!abierto) return;
    if (e.key === "Escape") return cerrar();
    if (e.key === "Tab") return setAbierto(false);
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const opciones = [...(raiz.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? [])];
    const actual = opciones.indexOf(document.activeElement as HTMLElement);
    opciones[(actual + (e.key === "ArrowDown" ? 1 : -1) + opciones.length) % opciones.length]?.focus();
  };

  const alternar = () => {
    // Si debajo no cabe la lista, se abre hacia arriba.
    const caja = boton.current?.getBoundingClientRect();
    if (!abierto && caja) setArriba(window.innerHeight - caja.bottom < window.innerHeight * 0.35 && caja.top > window.innerHeight - caja.bottom);
    setAbierto(!abierto);
  };

  return { abierto, arriba, raiz, boton, cerrar, teclas, alternar };
}
