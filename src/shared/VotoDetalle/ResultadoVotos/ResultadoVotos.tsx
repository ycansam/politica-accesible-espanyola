import { BarraVotos } from "../../BarraVotos/BarraVotos.tsx";
import type { Bando } from "../../services/posturas.ts";
import "./ResultadoVotos.css";

export function ResultadoVotos({ totales, mayoria }: { totales: Record<Bando, number>; mayoria: number | null }) {
  return (
    <div className="resultado">
      <p className="resultado__marcador">
        <span className="resultado__favor"><strong>{totales.apoya}</strong> a favor</span>
        <span className="resultado__contra"><strong>{totales.rechaza}</strong> en contra</span>
      </p>
      <BarraVotos totales={totales} tamano="grande" mayoria={mayoria} />
      <p className="muted">{totales.abstiene} se abstuvieron · {totales.ausente} no votaron</p>
      <p className="muted">{mayoria ? `Necesitaba al menos ${mayoria} votos a favor.` : "Gana si hay más votos a favor que en contra."}</p>
    </div>
  );
}
