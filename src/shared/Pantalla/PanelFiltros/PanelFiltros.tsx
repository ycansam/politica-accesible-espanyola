import { useAlBajar } from "../../scroll/useAlBajar.ts";
import { useState, type ReactNode } from "react";
import { Icono } from "../../Icono/Icono.tsx";
import "./PanelFiltros.css";

export function PanelFiltros({ activos, onRestablecer, children }: { activos: number; onRestablecer?: () => void; children: ReactNode }) {
  // En pantallas anchas empieza abierto; en móvil taparía las leyes.
  const [abierto, setAbierto] = useState(() => window.matchMedia("(min-width: 64rem)").matches);
  const oculta = useAlBajar();
  return (
    <aside className={`panel-filtros${abierto ? " panel-filtros--abierto" : ""}${oculta ? " panel-filtros--oculta" : ""}`} onKeyDown={(e) => { if (e.key === "Escape") setAbierto(false); }}>
      <button className="panel-filtros__boton" aria-expanded={abierto} aria-controls="panel-filtros"
        aria-label={`${abierto ? "Ocultar" : "Mostrar"} filtros${activos ? ` (${activos} aplicados)` : ""}`} onClick={() => setAbierto(!abierto)}>
        <Icono nombre="filtros" />
        <span className="panel-filtros__rotulo">Filtros</span>
        {activos > 0 && <span className="panel-filtros__numero">{activos}</span>}
        <span className="panel-filtros__flecha"><Icono nombre="der" size={18} /></span>
      </button>
      {/* Móvil: quitar los filtros sin tener que abrir la hoja. */}
      {onRestablecer && !abierto && <button type="button" className="panel-filtros__quitar" onClick={onRestablecer}>Restablecer</button>}
      {/* En móvil, lo oscuro de detrás: tocarlo cierra. */}
      <div className="panel-filtros__fondo" aria-hidden="true" onClick={() => setAbierto(false)} />
      {/* Se pliega sin desmontar para no perder lo escrito; `inert` lo saca del teclado. */}
      <div id="panel-filtros" className="panel-filtros__plegable" inert={!abierto}>
        <div className="panel-filtros__recorte">
          <div className="panel-filtros__contenido">
            {children}
            <div className="panel-filtros__pie">
              <button type="button" className="panel-filtros__restablecer" disabled={!onRestablecer} onClick={onRestablecer}>Restablecer filtros</button>
              {/* En móvil el panel tapa la lista: este botón lo cierra sin mover la página. */}
              <button type="button" className="panel-filtros__ver" onClick={() => setAbierto(false)}>Ver resultados</button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
