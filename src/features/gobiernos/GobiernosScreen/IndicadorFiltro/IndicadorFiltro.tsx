import { OPCIONES } from "../../../../shared/AsuntoCard/AsuntoDialogo/ComoMeAfecta/perfiles.ts";
import "./IndicadorFiltro.css";

/** Con un filtro puesto se queda pegado arriba al bajar: nunca hay que adivinar si las cifras están filtradas. */
export function IndicadorFiltro({ elegidos, onChange }: { elegidos: string[]; onChange: (ids: string[]) => void }) {
  const marcados = OPCIONES.filter((o) => elegidos.includes(o.id)).map((o) => o.opcion);
  if (!marcados.length) return null;
  return (
    <div className="indicador-filtro" role="status">
      <span><strong>Filtro aplicado:</strong> {marcados.join(", ")}</span>
      <button type="button" className="indicador-filtro__quitar" onClick={() => onChange([])}>Quitar filtro</button>
    </div>
  );
}
