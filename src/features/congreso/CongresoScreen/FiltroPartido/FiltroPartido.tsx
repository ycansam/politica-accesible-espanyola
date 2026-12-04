import type { Sentido } from "./partidos.ts";
import { SelectorPartido } from "./SelectorPartido/SelectorPartido.tsx";
import "./FiltroPartido.css";

const SENTIDOS: { id: Sentido; texto: string }[] = [{ id: "todo", texto: "Todo" }, { id: "favor", texto: "A favor" }, { id: "contra", texto: "En contra" }];

interface Props {
  partidos: string[];
  partido: string;
  sentido: Sentido;
  onPartido: (partido: string) => void;
  onSentido: (sentido: Sentido) => void;
}

export function FiltroPartido({ partidos, partido, sentido, onPartido, onSentido }: Props) {
  return (
    <div className="filtro-partido">
      <SelectorPartido partidos={partidos} valor={partido} onChange={onPartido} />
      <fieldset className="filtro-partido__sentido" disabled={!partido}>
        <legend>{partido ? `¿Qué votó ${partido}?` : "¿Qué votó? Elige antes un partido"}</legend>
        <div>
          {SENTIDOS.map((s) => (
            <button key={s.id} type="button" className={`filtro-partido__${s.id}`} aria-pressed={!!partido && sentido === s.id} onClick={() => onSentido(s.id)}>{s.texto}</button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
