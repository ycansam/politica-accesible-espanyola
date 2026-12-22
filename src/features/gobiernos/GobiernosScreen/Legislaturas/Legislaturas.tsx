import type { Etapa } from "../../services/legislaturas.ts";
import "./Legislaturas.css";

interface Props {
  etapas: Etapa[];
  elegidas: string[];
  onChange: (etapa: Etapa) => void;
}

/** Las legislaturas a la vista, para compararlas; pulsar una recorta el resumen a ella. */
export function Legislaturas({ etapas, elegidas, onChange }: Props) {
  const mayor = Math.max(...etapas.map((e) => e.votadas));
  return (
    <ul className="legislaturas">
      {etapas.map((e) => (
        <li key={e.mandato.id}>
          <button type="button" className="legislaturas__fila" title={`${e.mandato.gobierno.presidente}: ${e.aprobadas} aprobadas, ${e.rechazadas} rechazadas`} aria-pressed={elegidas.includes(e.mandato.id)} onClick={() => onChange(e)}>
            <span className="legislaturas__nombre">
              <span className="legislaturas__color" style={{ background: e.mandato.gobierno.color }} aria-hidden="true" />
              <strong>{e.anios}</strong> {e.mandato.gobierno.partido}
            </span>
            <span className="legislaturas__barra" style={{ width: `${(e.votadas / mayor) * 100}%` }} aria-hidden="true">
              <span className="legislaturas__si" style={{ flexGrow: e.aprobadas }} />
              <span className="legislaturas__no" style={{ flexGrow: e.rechazadas }} />
              <span className="legislaturas__resto" style={{ flexGrow: e.votadas - e.aprobadas - e.rechazadas }} />
            </span>
            <span className="legislaturas__cifras">{e.votadas} tramitadas</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
