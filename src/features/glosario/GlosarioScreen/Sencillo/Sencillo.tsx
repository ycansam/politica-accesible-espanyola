import { PreguntarIA } from "../../../../shared/PreguntarIA/PreguntarIA.tsx";
import { CAMINO, PREGUNTAS } from "./preguntas.ts";
import "./Sencillo.css";

export function Sencillo() {
  return (
    <div className="sencillo">
      <section>
        <h2 className="sencillo__titulo">Cómo nace una ley</h2>
        <ol className="sencillo__camino">
          {CAMINO.map((paso) => (
            <li key={paso.titulo} className="sencillo__paso">
              <strong>{paso.titulo}</strong>
              <span>{paso.texto}</span>
            </li>
          ))}
        </ol>
      </section>
      <section>
        <h2 className="sencillo__titulo">Dudas habituales</h2>
        {PREGUNTAS.map((p) => (
          <details key={p.pregunta} className="sencillo__duda">
            <summary>{p.pregunta}</summary>
            <div className="sencillo__respuesta">
              <p>{p.respuesta}</p>
              {p.ejemplo && <p className="sencillo__ejemplo">Por ejemplo: {p.ejemplo}</p>}
              {p.palabra && <p className="muted">En los textos lo verás como: {p.palabra}.</p>}
              <PreguntarIA pregunta={`Sobre las leyes en España: ${p.pregunta} Cita la fuente oficial.`} />
            </div>
          </details>
        ))}
      </section>
    </div>
  );
}
