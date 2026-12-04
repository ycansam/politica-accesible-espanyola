import type { Votacion } from "../types.ts";
import { Hemiciclo } from "./Hemiciclo/Hemiciclo.tsx";
import { ResultadoVotos } from "./ResultadoVotos/ResultadoVotos.tsx";
import { useVotoDetalle } from "./useVotoDetalle.ts";
import { VotoPartidos } from "./VotoPartidos/VotoPartidos.tsx";
import "./VotoDetalle.css";

export function VotoDetalle({ votacion }: { votacion: Votacion }) {
  const s = useVotoDetalle(votacion);
  if (votacion.asentimiento) return <p>Se aprobó sin votación: nadie se opuso.</p>;
  if (!s.escanos.length) return <p>El Congreso no publicó qué votó cada partido en esta votación.</p>;
  return (
    <div className="voto-detalle">
      <div className="voto-detalle__resultado"><ResultadoVotos totales={s.totales} mayoria={votacion.mayoriaExigida} /></div>
      <div className="voto-detalle__hemiciclo">
        <Hemiciclo escanos={s.escanos} contraria={s.contraria} modo={s.modo} resaltado={s.resaltado} />
        <div className="voto-detalle__colores" role="group" aria-label="Colorear el hemiciclo">
          <span className="muted">Colores:</span>
          <button aria-pressed={s.modo === "partido"} onClick={() => s.setModo("partido")}>Partidos</button>
          <button aria-pressed={s.modo === "voto"} onClick={() => s.setModo("voto")}>Voto</button>
        </div>
        <p className="muted">Cada punto es un diputado. La posición es orientativa.</p>
      </div>
      <div className="voto-detalle__partidos">
        <h3 className="voto-detalle__titulo">Qué votó cada partido</h3>
        <VotoPartidos partidos={s.partidos} contraria={s.contraria} resaltado={s.resaltado} resaltar={s.resaltar} />
      </div>
    </div>
  );
}
