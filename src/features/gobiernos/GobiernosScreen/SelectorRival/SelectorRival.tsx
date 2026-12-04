import { colorDePartido } from "../../../../shared/services/grupos.ts";
import { TODOS } from "../../services/resumen.ts";
import "./SelectorRival.css";

export function SelectorRival({ partidos, elegido, onChange }: { partidos: string[]; elegido: string; onChange: (partido: string) => void }) {
  return (
    <fieldset className="selector-rival">
      <legend className="selector-rival__titulo">Partido que comparar</legend>
      {partidos.map((p) => (
        <button key={p} type="button" className="selector-rival__opcion" aria-pressed={p === elegido} onClick={() => onChange(p)}>
          {p !== TODOS && <span className="selector-rival__color" style={{ background: colorDePartido(p) }} aria-hidden="true" />}{p}
        </button>
      ))}
    </fieldset>
  );
}
