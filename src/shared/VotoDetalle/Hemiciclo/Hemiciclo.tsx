import { grupoDe } from "../../services/grupos.ts";
import { asientos, type Escano } from "../../services/hemiciclo.ts";
import { bandoDe } from "../../services/posturas.ts";
import "./Hemiciclo.css";

interface Props {
  escanos: Escano[];
  contraria: boolean;
  modo: "partido" | "voto";
  resaltado: string | null;
}

export function Hemiciclo({ escanos, contraria, modo, resaltado }: Props) {
  const puntos = asientos(escanos.length);
  return (
    <svg className="hemiciclo" viewBox="-104 -104 208 108" role="img" aria-label={`Hemiciclo del Congreso con ${escanos.length} diputados`}>
      {escanos.map((e, i) => (
        <circle key={i} cx={puntos[i]!.x} cy={puntos[i]!.y} r="2.5"
          className={`hemiciclo__seat${modo === "voto" ? ` hemiciclo__seat--${bandoDe(e.voto, contraria)}` : ""}${resaltado && resaltado !== e.grupo ? " hemiciclo__seat--apagado" : ""}`}
          style={modo === "partido" ? { fill: grupoDe(e.grupo).color } : undefined} />
      ))}
    </svg>
  );
}
