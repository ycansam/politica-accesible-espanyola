import { APARTADOS, CONTACTO } from "./apartados.ts";
import "./LegalScreen.css";

/** Las direcciones escritas en un párrafo se pueden pulsar. */
function ConEnlaces({ texto }: { texto: string }) {
  return texto.split(/(https:\/\/[^\s),]+)/).map((trozo, i) => (i % 2 ? <a key={i} href={trozo}>{trozo}</a> : trozo));
}

export function LegalScreen() {
  return (
    <article className="legal">
      <h1>Aviso legal y condiciones de uso</h1>
      {APARTADOS.map((a) => (
        <section key={a.titulo}>
          <h2>{a.titulo}</h2>
          {a.parrafos.map((p) => <p key={p}><ConEnlaces texto={p} /></p>)}
        </section>
      ))}
      <section>
        <h2>Errores y contacto</h2>
        <p>¿Has visto un error? <a href={CONTACTO}>Avísanos en GitHub</a> y lo corregimos.</p>
      </section>
    </article>
  );
}
