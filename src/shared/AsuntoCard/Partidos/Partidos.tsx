import { Icono } from "../../Icono/Icono.tsx";
import type { Lados } from "../../services/protagonistas.ts";
import "./Partidos.css";

const FILAS = [
  { lado: "favor", icono: "check", etiqueta: "A favor" },
  { lado: "contra", icono: "x", etiqueta: "En contra" },
] as const;

/** El icono y el texto oculto repiten lo que dice el color. */
export function Partidos({ lados }: { lados: Lados }) {
  return FILAS.filter((f) => lados[f.lado].length > 0).map((f) => (
    <span key={f.lado} className={`tags-partido tags-partido--${f.lado}`} title={f.etiqueta}>
      <Icono nombre={f.icono} size={14} />
      <span className="sr-only">{f.etiqueta}: </span>
      {lados[f.lado].map((nombre) => <span key={nombre} className="tags-partido__tag">{nombre}</span>)}
    </span>
  ));
}
