import { OPCIONES } from "../AsuntoCard/AsuntoDialogo/ComoMeAfecta/perfiles.ts";
import { useDesplegable } from "./useDesplegable.ts";
import "./FiltroPerfiles.css";

/** Desplegable de varias opciones: lo marcado se va acumulando en una caja. */
export function FiltroPerfiles({ elegidos, onChange }: { elegidos: string[]; onChange: (v: string[]) => void }) {
  const { abierto, caja, alternar } = useDesplegable();
  const marcar = (id: string) => onChange(elegidos.includes(id) ? elegidos.filter((x) => x !== id) : [...elegidos, id]);
  const marcados = OPCIONES.filter((o) => elegidos.includes(o.id));
  return (
    <div className="perfiles" ref={caja}>
      <span className="perfiles__etiqueta">¿Cómo me afecta? Soy…</span>
      <button type="button" className="perfiles__abrir" aria-expanded={abierto} onClick={alternar}>
        <span>{marcados.length ? (marcados.length === 1 ? "1 marcado" : `${marcados.length} marcados`) : "Elige uno o varios"}</span>
        <span aria-hidden="true">{abierto ? "▴" : "▾"}</span>
      </button>
      {abierto && (
        <ul className="perfiles__lista">
          {OPCIONES.map((o) => (
            <li key={o.id}>
              <label className="perfiles__opcion">
                <input type="checkbox" checked={elegidos.includes(o.id)} onChange={() => marcar(o.id)} />
                <span>{o.opcion}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
      {/* La caja va debajo de la lista para que, al marcar, las casillas no se muevan. */}
      {marcados.length > 0 && (
        <div className="perfiles__caja">
          {marcados.map((o) => (
            <button key={o.id} type="button" className="perfiles__ficha" onClick={() => marcar(o.id)} aria-label={`Quitar ${o.opcion}`}>
              {o.opcion} <span aria-hidden="true">×</span>
            </button>
          ))}
        </div>
      )}
      {marcados.length > 0 && <p className="muted">Salen las leyes que afectan a cualquiera de lo marcado. La clasificación la hace una inteligencia artificial y puede fallar.</p>}
    </div>
  );
}
