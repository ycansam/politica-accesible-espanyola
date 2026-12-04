import { Dialogo } from "../../../../../shared/Dialogo/Dialogo.tsx";
import { abrirFicha } from "../../../../../shared/navegacion/navegacion.ts";
import type { Asunto } from "../../../../../shared/services/asuntos.ts";
import { codigoDe } from "../../../../../shared/services/codigos.ts";
import { fechaLarga } from "../../../../../shared/services/format.ts";
import "./ListaVotos.css";

/** Las leyes que hay detrás de una barra; pulsar una abre su ficha encima. */
export function ListaVotos({ titulo, asuntos, onClose }: { titulo: string; asuntos: Asunto[]; onClose: () => void }) {
  return (
    <Dialogo etiquetas={<span className="muted">{asuntos.length} {asuntos.length === 1 ? "ley o decreto" : "leyes y decretos"}</span>} titulo={titulo} onClose={onClose}>
      <ul className="lista-votos">
        {asuntos.map((a) => (
          <li key={a.id}>
            <button type="button" aria-haspopup="dialog" onClick={() => abrirFicha("ley", codigoDe(a))}>
              <strong>{a.titulo}</strong>
              <span className="muted">{fechaLarga(a.fecha)}</span>
            </button>
          </li>
        ))}
      </ul>
    </Dialogo>
  );
}
