import { Icono } from "../Icono/Icono.tsx";
import { useCopiarCorreo } from "./useCopiarCorreo.ts";
import "./Contacto.css";

const LINKEDIN = "https://www.linkedin.com/in/yeray-candel-sampedro/";
/** Partida en dos para que no aparezca tal cual en el texto de la página. */
const CORREO = ["yeraycandel", "gmail.com"].join("@");

/** Quién hizo la web y cómo escribirle; va en el pie de todas las páginas. */
export function Contacto() {
  const correo = useCopiarCorreo(CORREO);
  return (
    <section className="contacto" aria-labelledby="contacto-titulo">
      <h2 id="contacto-titulo" className="contacto__titulo">¿Un error, una idea o quieres colaborar?</h2>
      <p>Me llamo Yeray y mantengo esta web. Escríbeme.</p>
      <div className="contacto__acciones">
        <button type="button" className="contacto__boton" onClick={correo.copiar}>
          <Icono nombre={correo.estado === "copiado" ? "check" : "correo"} size={16} /> {correo.estado === "copiado" ? "Correo copiado" : "Copiar correo"}
        </button>
        <a className="contacto__boton" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
          <Icono nombre="externo" size={16} /> LinkedIn
        </a>
      </div>
      {/* Siempre presente para que los lectores de pantalla anuncien el cambio. */}
      <span className={correo.estado === "manual" ? "contacto__aviso" : "sr-only"} role="status">
        {correo.estado === "copiado" ? "Correo copiado. Ya puedes pegarlo." : correo.estado === "manual" ? `Copia este correo: ${CORREO}` : ""}
      </span>
    </section>
  );
}
