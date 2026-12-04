import type { ReactNode } from "react";
import { Icono } from "../Icono/Icono.tsx";
import "./MarcaFiltro.css";

/** Envuelve un filtro y lo señala cuando está recortando la lista. */
export function MarcaFiltro({ activo, children }: { activo: boolean; children: ReactNode }) {
  return (
    <div className={`marca-filtro${activo ? " marca-filtro--activo" : ""}`}>
      {activo && <span className="marca-filtro__rotulo"><Icono nombre="check" size={14} />Aplicado</span>}
      {children}
    </div>
  );
}
