import type { ReactNode } from "react";
import { Icono, type NombreIcono } from "../Icono/Icono.tsx";
import "./Etiqueta.css";

export type Tono = "ok" | "ko" | "wait" | "ley" | "urg" | "otro";

export function Etiqueta({ tono, icono, children, ayuda }: { tono: Tono; icono?: NombreIcono; ayuda?: string; children: ReactNode }) {
  return (
    <span className={`etiqueta etiqueta--${tono}`} title={ayuda}>
      {icono && <Icono nombre={icono} size={14} />}
      {children}
    </span>
  );
}
