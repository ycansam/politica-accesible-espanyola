import type { ReactNode } from "react";
import "./BarraFiltros.css";

export function BarraFiltros({ children }: { children: ReactNode }) {
  return <div className="barra-filtros">{children}</div>;
}
