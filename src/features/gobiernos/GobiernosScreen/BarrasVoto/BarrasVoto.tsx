import { useState } from "react";
import type { Asunto } from "../../../../shared/services/asuntos.ts";
import type { Barra } from "../../services/comparacion.ts";
import { ListaVotos } from "./ListaVotos/ListaVotos.tsx";
import "./BarrasVoto.css";

const mayuscula = (t: string) => t[0]!.toUpperCase() + t.slice(1);
const pct = (n: number, total: number) => Math.round((n / total) * 100);

const UNA = { propuestas: "propuesta", votaciones: "votación", "votos de otros partidos": "voto de otro partido" };

interface Props {
  barras: Barra[];
  /** Qué se cuenta bajo cada nombre: «votaciones», «propuestas»… */
  unidad: keyof typeof UNA;
  /** Título de la ventana con las leyes que hay detrás de un porcentaje. */
  titulo: (barra: Barra, sentido: string) => string;
  /** Si está en las barras, las demás se pliegan. */
  resaltado?: string;
  /** Cómo se llaman los dos lados cuando «a favor» y «en contra» no dicen de qué. */
  lados?: [string, string];
  /** Una sola medida (la parte `contra`), con su frase. Sin leyenda ni los otros tramos. */
  medida?: (barra: Barra) => string;
  /** Partidos sin votos sobre propuestas del Gobierno en estas fechas: salen al final, con el motivo. */
  ausentes?: { nombre: string; motivo: string }[];
}

/** Una barra por fila: a favor, ni una cosa ni otra, en contra. */
export function BarrasVoto({ barras, unidad, titulo, resaltado, medida, ausentes = [], lados = ["a favor", "en contra"] }: Props) {
  const [lista, setLista] = useState<{ titulo: string; asuntos: Asunto[] } | null>(null);
  const hayResaltado = barras.some((b) => b.nombre === resaltado);
  if (!barras.length) return <p className="muted">No hay votos por partido con estos filtros.</p>;
  return (
    <>
      {!medida && <ul className="barras__leyenda" aria-hidden="true">
        <li className="barras__favor">{mayuscula(lados[0])}</li>
        <li className="barras__resto">Abstención, dividido o sin voto</li>
        <li className="barras__contra">{mayuscula(lados[1])}</li>
      </ul>}
      {resaltado && !hayResaltado && <p className="muted">{resaltado} no aparece en esta comparación: se muestran todos.</p>}
      <ul className="barras">
        {barras.map((b) => {
          const resumen = `${b.nombre}: ${b.favor} ${lados[0]}, ${b.contra} ${lados[1]}, de ${b.total}`;
          const clase = hayResaltado && b.nombre !== resaltado ? "barras__fila barras__fila--oculta" : "barras__fila";
          if (medida) return (
            <li key={b.nombre} className={clase}><div className="barras__contenido">
              <span className="barras__nombre">{b.nombre}</span>
              <span className="barras__barra barras__barra--sola" aria-hidden="true"><span className="barras__contra" style={{ width: `${pct(b.contra, b.total)}%` }} /></span>
              <span className="barras__cifras">
                <button type="button" aria-haspopup="dialog" disabled={!b.enContra.length} onClick={() => setLista({ titulo: titulo(b, "en contra"), asuntos: b.enContra })}>{medida(b)}</button>
              </span>
            </div></li>
          );
          return (
            <li key={b.nombre} className={clase}><div className="barras__contenido">
              <span className="barras__nombre">{b.nombre.replace(/^el /, "El ")} <small>{b.total.toLocaleString("es-ES")} {b.total === 1 ? UNA[unidad] : unidad}</small></span>
              <span className="barras__barra" role="img" aria-label={resumen} title={resumen}>
                {b.favor > 0 && <span className="barras__favor" style={{ flexGrow: b.favor }} />}
                {b.total - b.favor - b.contra > 0 && <span className="barras__resto" style={{ flexGrow: b.total - b.favor - b.contra }} />}
                {b.contra > 0 && <span className="barras__contra" style={{ flexGrow: b.contra }} />}
              </span>
              {/* Cada porcentaje abre las leyes que hay detrás. */}
              <span className="barras__cifras">
                {([[lados[0], b.favor, b.aFavor], [lados[1], b.contra, b.enContra]] as const).map(([sentido, votos, leyes]) => (
                  <button key={sentido} type="button" aria-haspopup="dialog" disabled={!leyes.length} title={leyes.length ? `Ver ${leyes.length === 1 ? "la ley" : `las ${leyes.length}`} ${sentido}` : undefined}
                    onClick={() => setLista({ titulo: titulo(b, sentido), asuntos: leyes })}>
                    {pct(votos, b.total)} % {sentido}
                  </button>
                ))}
              </span>
            </div></li>
          );
        })}
        {ausentes.map(({ nombre, motivo }) => (
          <li key={nombre} className={hayResaltado ? "barras__fila barras__fila--oculta" : "barras__fila"}><div className="barras__contenido">
            <span className="barras__nombre">{nombre}</span>
            <span className="barras__ausente">{motivo}</span>
          </div></li>
        ))}
      </ul>
      {lista && <ListaVotos titulo={lista.titulo} asuntos={lista.asuntos} onClose={() => setLista(null)} />}
    </>
  );
}
