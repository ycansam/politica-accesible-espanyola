import { AsuntoCard } from "../../../../../shared/AsuntoCard/AsuntoCard.tsx";
import { Icono } from "../../../../../shared/Icono/Icono.tsx";
import type { Asunto } from "../../../../../shared/services/asuntos.ts";
import "./Pendientes.css";

/** Lo que aún espera decisión en esas fechas, plegado hasta que se pide. */
export function Pendientes({ asuntos, cuando }: { asuntos: Asunto[]; cuando: string }) {
  return (
    <details className="pendientes">
      <summary className="pendientes__resumen">
        <span className="pendientes__icono"><Icono nombre="reloj" size={24} /></span>
        <span className="pendientes__texto">
          <strong>{asuntos.length} {asuntos.length === 1 ? "pendiente" : "pendientes"} de aprobar</strong>
          <span>Todavía sin decidir {cuando}</span>
        </span>
        <span className="pendientes__flecha"><Icono nombre="der" size={20} /></span>
      </summary>
      <ul className="pendientes__lista">{asuntos.map((a) => <li key={a.id}><AsuntoCard asunto={a} /></li>)}</ul>
    </details>
  );
}
