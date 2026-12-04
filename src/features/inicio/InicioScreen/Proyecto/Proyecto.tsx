import { useDataset } from "../../../../shared/data/useDataset.ts";
import { Enlace } from "../../../../shared/navegacion/Enlace.tsx";
import "./Proyecto.css";

const PASOS = [
  { titulo: "Por qué existe", texto: "El BOE y el Congreso lo publican todo, pero en un lenguaje difícil. Aquí lo ordenamos para que lo entienda cualquiera." },
  { titulo: "De dónde sale", texto: "Del Boletín Oficial del Estado, de las votaciones y boletines del Congreso y del proyecto abierto escrutinio." },
  { titulo: "Qué no es", texto: "No es una web oficial ni de ningún partido. Es gratuita, sin publicidad, sin registro y sin cookies." },
];

export function Proyecto() {
  const { asuntos, normas } = useDataset();
  const cifras = [
    { numero: normas.length, texto: "normas del BOE" },
    { numero: asuntos.length, texto: "leyes y decretos votados" },
    { numero: asuntos.filter((a) => a.estado === "adelante").length, texto: "salieron adelante" },
  ];
  return (
    <section className="proyecto" aria-labelledby="proyecto-titulo">
      <h2 id="proyecto-titulo" className="proyecto__titulo">Sobre el proyecto</h2>
      <ul className="proyecto__cifras">
        {cifras.map((c) => (
          <li key={c.texto}><strong>{c.numero.toLocaleString("es-ES")}</strong><span>{c.texto}</span></li>
        ))}
      </ul>
      <ul className="proyecto__pasos">
        {PASOS.map((p) => (
          <li key={p.titulo}><h3>{p.titulo}</h3><p>{p.texto}</p></li>
        ))}
      </ul>
      <p className="proyecto__mas">
        <Enlace ruta="legal">Aviso legal y condiciones</Enlace>
        <a className="proyecto__codigo" href="https://github.com/ycansam/politica-accesible-espanyola">Código en GitHub</a>
      </p>
    </section>
  );
}
