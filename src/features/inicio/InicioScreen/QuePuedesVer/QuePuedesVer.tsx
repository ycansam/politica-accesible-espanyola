import { Icono, type NombreIcono } from "../../../../shared/Icono/Icono.tsx";
import "./QuePuedesVer.css";

const COSAS: { icono: NombreIcono; titulo: string; texto: string }[] = [
  { icono: "documento", titulo: "Al abrir una ley", texto: "Una explicación en sencillo, cómo puede afectarte, qué votó cada partido (cuando consta) y el enlace al texto oficial del BOE." },
  { icono: "externo", titulo: "Preguntar a ChatGPT", texto: "El botón abre ChatGPT en otra pestaña con la pregunta ya escrita, que puedes leer antes. Es un servicio externo y puede equivocarse: contrasta con el texto oficial." },
  { icono: "filtros", titulo: "Filtrar lo que te importa", texto: "Busca por tema o palabra y, en las votaciones, por partido o según quién eres: inquilino, autónomo, pensionista…" },
];

export function QuePuedesVer() {
  return (
    <section className="que-ver" aria-labelledby="que-ver-titulo">
      <h2 id="que-ver-titulo">Qué puedes ver</h2>
      <ul>
        {COSAS.map((c) => (
          <li key={c.titulo}>
            <span className="que-ver__icono"><Icono nombre={c.icono} size={22} /></span>
            <h3>{c.titulo}</h3>
            <p>{c.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
