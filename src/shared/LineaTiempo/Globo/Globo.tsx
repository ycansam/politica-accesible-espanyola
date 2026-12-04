import type { CSSProperties } from "react";
import type { EstadoGlobo } from "./useGlobo.ts";
import "./Globo.css";

/** Texto flotante bajo el elemento señalado; el botón ya lo lleva en su etiqueta accesible. */
export function Globo({ texto, x, ancho, visible }: EstadoGlobo) {
  return (
    <p className={visible ? "globo globo--visible" : "globo"} aria-hidden="true"
      style={{ "--x": `${x}px`, "--ancho": `${ancho}px` } as CSSProperties}>
      {texto}
    </p>
  );
}
