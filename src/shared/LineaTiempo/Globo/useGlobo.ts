import { useState, type FocusEvent, type MouseEvent, type RefObject } from "react";

export interface EstadoGlobo {
  texto: string;
  /** Centro del elemento señalado, en píxeles desde el borde izquierdo del contenedor. */
  x: number;
  ancho: number;
  visible: boolean;
}

/** El globo vive fuera de la lista con scroll para que esta no lo recorte. */
export function useGlobo(contenedor: RefObject<HTMLElement | null>) {
  const [estado, setEstado] = useState<EstadoGlobo>({ texto: "", x: 0, ancho: 0, visible: false });
  const ocultar = () => setEstado((e) => ({ ...e, visible: false }));
  const disparadores = (texto: string) => {
    const mostrar = (evento: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>) => {
      const caja = contenedor.current?.getBoundingClientRect();
      if (!caja) return;
      const objetivo = evento.currentTarget.getBoundingClientRect();
      setEstado({ texto, x: objetivo.left + objetivo.width / 2 - caja.left, ancho: caja.width, visible: true });
    };
    return { onMouseEnter: mostrar, onFocus: mostrar, onMouseLeave: ocultar, onBlur: ocultar };
  };
  return { estado, disparadores, ocultar };
}
