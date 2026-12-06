import { useDataset } from "../../../../shared/data/useDataset.ts";
import { Icono, type NombreIcono } from "../../../../shared/Icono/Icono.tsx";
import { Enlace } from "../../../../shared/navegacion/Enlace.tsx";
import "./Proyecto.css";

const PASOS: { icono: NombreIcono; titulo: string; texto: string }[] = [
  { icono: "libro", titulo: "Por qué existe", texto: "El BOE y el Congreso lo publican todo, pero en un lenguaje difícil. Aquí lo ordenamos para que lo entienda cualquiera." },
  { icono: "documento", titulo: "De dónde sale", texto: "Del Boletín Oficial del Estado, de las votaciones y boletines del Congreso y del proyecto abierto escrutinio." },
  { icono: "votos", titulo: "Qué no es", texto: "No es una web oficial ni de ningún partido. Es gratuita, sin publicidad, sin registro y sin cookies." },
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
      <div className="proyecto__portada">
        <h2 id="proyecto-titulo" className="proyecto__titulo">¿Qué es PoliticAAAE?</h2>
        <p className="proyecto__que">
          Una web para saber qué leyes se aprueban en España, qué votó cada partido y cómo te puede afectar, sin tener que descifrar el lenguaje del BOE.
          Reúne las votaciones del Congreso, las normas publicadas, un calendario, un repaso por gobiernos y un glosario. Está pensada para que cualquier persona pueda usarla y entenderla, sin saber de leyes ni de política.
        </p>
        <ul className="proyecto__cifras">
          {cifras.map((c) => (
            <li key={c.texto}><strong>{c.numero.toLocaleString("es-ES")}</strong><span>{c.texto}</span></li>
          ))}
        </ul>
      </div>
      <ul className="proyecto__pasos">
        {PASOS.map((p) => (
          <li key={p.titulo}><span className="proyecto__icono"><Icono nombre={p.icono} size={22} /></span><h3>{p.titulo}</h3><p>{p.texto}</p></li>
        ))}
      </ul>
      <p className="proyecto__mas">
        <Enlace ruta="legal">Aviso legal y condiciones</Enlace>
        <a className="proyecto__codigo" href="https://github.com/ycansam/politica-accesible-espanyola">Código en GitHub</a>
      </p>
      <p className="proyecto__derechos">© 2026 PoliticAAAE. Todos los derechos reservados.</p>
    </section>
  );
}
