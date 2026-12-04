import { useState } from "react";
import type { Asunto } from "../../../../shared/services/asuntos.ts";
import type { Barra } from "../../services/comparacion.ts";
import { ListaVotos } from "./ListaVotos/ListaVotos.tsx";
import "./BarrasVoto.css";

const pct = (n: number, total: number) => Math.round((n / total) * 100);

interface Props {
  barras: Barra[];
  /** Qué se cuenta bajo cada nombre: «votaciones», «propuestas»… */
  unidad: string;
  /** Título de la ventana con las leyes que hay detrás de un porcentaje. */
  titulo: (barra: Barra, sentido: string) => string;
  resaltado?: string;
}

/** Una barra por fila: a favor, ni una cosa ni otra, en contra. */
export function BarrasVoto({ barras, unidad, titulo, resaltado }: Props) {
  const [lista, setLista] = useState<{ titulo: string; asuntos: Asunto[] } | null>(null);
  const hayResaltado = barras.some((b) => b.nombre === resaltado);
  if (!barras.length) return <p className="muted">No hay votos por partido con estos filtros.</p>;
  return (
    <>
      <ul className="barras__leyenda" aria-hidden="true">
        <li className="barras__favor">A favor</li>
        <li className="barras__resto">Abstención, dividido o sin voto</li>
        <li className="barras__contra">En contra</li>
      </ul>
      <ul className="barras">
        {barras.map((b) => {
          const resumen = `${b.nombre}: ${b.favor} a favor, ${b.contra} en contra, de ${b.total}`;
          return (
            <li key={b.nombre} className={hayResaltado && b.nombre !== resaltado ? "barras__fila barras__fila--apagada" : "barras__fila"}>
              <span className="barras__nombre">{b.nombre.replace(/^el /, "El ")} <small>{b.total.toLocaleString("es-ES")} {unidad}</small></span>
              <span className="barras__barra" role="img" aria-label={resumen} title={resumen}>
                {b.favor > 0 && <span className="barras__favor" style={{ flexGrow: b.favor }} />}
                {b.total - b.favor - b.contra > 0 && <span className="barras__resto" style={{ flexGrow: b.total - b.favor - b.contra }} />}
                {b.contra > 0 && <span className="barras__contra" style={{ flexGrow: b.contra }} />}
              </span>
              {/* Cada porcentaje abre las leyes que hay detrás. */}
              <span className="barras__cifras">
                {([["a favor", b.favor, b.aFavor], ["en contra", b.contra, b.enContra]] as const).map(([sentido, votos, leyes]) => (
                  <button key={sentido} type="button" aria-haspopup="dialog" disabled={!leyes.length} title={leyes.length ? `Ver ${leyes.length === 1 ? "la ley" : `las ${leyes.length}`} ${sentido}` : undefined}
                    onClick={() => setLista({ titulo: titulo(b, sentido), asuntos: leyes })}>
                    {pct(votos, b.total)} % {sentido}
                  </button>
                ))}
              </span>
            </li>
          );
        })}
      </ul>
      {lista && <ListaVotos titulo={lista.titulo} asuntos={lista.asuntos} onClose={() => setLista(null)} />}
    </>
  );
}
