import { abrirFicha } from "../../../../shared/navegacion/navegacion.ts";
import { colorDePartido } from "../../../../shared/services/grupos.ts";
import type { Asunto } from "../../../../shared/services/asuntos.ts";
import type { Fila } from "../../services/recuento.ts";
import "./TablaVotos.css";

/** El color de partido solo identifica; lo que votó se lee en la barra. */
const color = (nombre: string) => colorDePartido(nombre.match(/^Gobierno \((.+)\)$/)?.[1] ?? nombre.replace(/^el /, ""));
const tanto = (parte: number, total: number) => Math.round((parte / total) * 100);

function Lista({ titulo, asuntos }: { titulo: string; asuntos: Asunto[] }) {
  if (!asuntos.length) return null;
  return (
    <details className="tabla-votos__detalle">
      <summary>{titulo}: ver {asuntos.length === 1 ? "la que fue" : `las ${asuntos.length}`}</summary>
      <ul>
        {asuntos.map((a) => <li key={a.id}><button onClick={() => abrirFicha("ley", a.id)}>{a.titulo}</button></li>)}
      </ul>
    </details>
  );
}

export function TablaVotos({ filas, frase }: { filas: Fila[]; frase: (fila: Fila) => string }) {
  if (!filas.length) return <p className="muted">No hay votaciones con datos para esta selección.</p>;
  const ordenadas = [...filas].sort((a, b) => b.contra.length / b.total - a.contra.length / a.total || b.total - a.total);
  return (
    <>
      <p className="tabla-votos__leyenda">
        <span className="tabla-votos__clave tabla-votos__favor" aria-hidden="true" />A favor
        <span className="tabla-votos__clave tabla-votos__resto" aria-hidden="true" />Abstención o dividido
        <span className="tabla-votos__clave tabla-votos__contra" aria-hidden="true" />En contra
      </p>
      <ul className="tabla-votos">
        {ordenadas.map((f) => {
          const resto = f.total - f.favor.length - f.contra.length;
          const partes = [["favor", f.favor.length, "A favor"], ["resto", resto, "Abstención o dividido"], ["contra", f.contra.length, "En contra"]] as const;
          return (
            <li key={f.nombre} className="tabla-votos__fila">
              <p className="tabla-votos__nombre">
                <span className="tabla-votos__partido" style={{ background: color(f.nombre) }} aria-hidden="true" />
                {f.nombre.replace(/^el /, "")}
              </p>
              <p className="tabla-votos__cifra"><strong>{tanto(f.contra.length, f.total)} %</strong> en contra</p>
              <div className="tabla-votos__barra" role="img" aria-label={`${frase(f)}. A favor ${f.favor.length}, abstención o dividido ${resto}`}>
                {partes.map(([clase, valor, texto]) => valor > 0 && <span key={clase} className={`tabla-votos__${clase}`} style={{ flexGrow: valor }} title={`${texto}: ${valor} de ${f.total}`} />)}
              </div>
              <p className="tabla-votos__frase">{frase(f)}</p>
              <div className="tabla-votos__detalles">
                <Lista titulo="A favor" asuntos={f.favor} />
                <Lista titulo="En contra" asuntos={f.contra} />
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
