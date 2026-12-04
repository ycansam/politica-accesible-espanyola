import type { CSSProperties } from "react";
import { Selector } from "../../../../../shared/Selector/Selector.tsx";
import { colorDePartido } from "../../../../../shared/services/grupos.ts";
import "./SelectorPartido.css";

interface Props {
  partidos: string[];
  valor: string;
  onChange: (partido: string) => void;
}

const punto = (partido: string) => (
  <span className="selector-partido__punto" style={partido ? ({ "--color": colorDePartido(partido) } as CSSProperties) : undefined} />
);

export function SelectorPartido({ partidos, valor, onChange }: Props) {
  const opciones = [{ id: "", texto: "Todos los partidos" }, ...partidos.map((p) => ({ id: p, texto: p }))];
  return <Selector etiqueta="Partido" opciones={opciones} valor={valor} onChange={onChange} marca={punto} />;
}
