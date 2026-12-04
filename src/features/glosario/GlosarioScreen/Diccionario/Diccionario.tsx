import { APARTADOS } from "./terminos.ts";
import "./Diccionario.css";

export function Diccionario() {
  return (
    <div>
      <nav className="glosario__indice" aria-label="Apartados del glosario">
        {APARTADOS.map((a) => (
          <button key={a.id} onClick={() => document.getElementById(`glosario-${a.id}`)?.scrollIntoView()}>{a.titulo}</button>
        ))}
      </nav>
      {APARTADOS.map((a) => (
        <section key={a.id} id={`glosario-${a.id}`} className="glosario__apartado">
          <h2>{a.titulo}</h2>
          <dl className="glosario__lista">
            {a.terminos.map((t) => (
              <div key={t.palabra} className="glosario__termino">
                <dt>{t.palabra}</dt>
                <dd>{t.significado}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
