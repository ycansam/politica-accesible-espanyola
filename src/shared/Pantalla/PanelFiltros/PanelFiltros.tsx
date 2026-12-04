import { useState, type ReactNode } from "react";
import { Icono } from "../../Icono/Icono.tsx";
import "./PanelFiltros.css";

export function PanelFiltros({ activos, children }: { activos: number; children: ReactNode }) {
  // En pantallas anchas empieza abierto; en móvil taparía las leyes.
  const [abierto, setAbierto] = useState(() => window.matchMedia("(min-width: 64rem)").matches);
  return (
    <aside className={`panel-filtros${abierto ? " panel-filtros--abierto" : ""}`}>
      <button className="panel-filtros__boton" aria-expanded={abierto} aria-controls="panel-filtros"
        aria-label={`${abierto ? "Ocultar" : "Mostrar"} filtros${activos ? ` (${activos} aplicados)` : ""}`} onClick={() => setAbierto(!abierto)}>
        <Icono nombre="filtros" />
        <span className="panel-filtros__rotulo">Filtros</span>
        {activos > 0 && <span className="panel-filtros__numero">{activos}</span>}
        <span className="panel-filtros__flecha"><Icono nombre="der" size={18} /></span>
      </button>
      {/* Se pliega sin desmontar para no perder lo escrito; `inert` lo saca del teclado. */}
      <div id="panel-filtros" className="panel-filtros__plegable" inert={!abierto}>
        <div className="panel-filtros__recorte">
          <div className="panel-filtros__contenido">{children}</div>
        </div>
      </div>
    </aside>
  );
}
