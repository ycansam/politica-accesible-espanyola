import { Icono } from "../Icono/Icono.tsx";
import { useContacto } from "./useContacto.ts";
import { useCopiarCorreo } from "./useCopiarCorreo.ts";
import "./Contacto.css";

const LINKEDIN = "https://www.linkedin.com/in/yeray-candel-sampedro/";
/** Partida en dos para que no aparezca tal cual en el texto de la página. */
const CORREO = ["yeraycandel", "gmail.com"].join("@");

/** Quién hizo la web y cómo escribirle; flotante en todas las páginas y se puede ocultar. */
export function Contacto() {
  const { abierto, abrir, ocultar } = useContacto();
  const correo = useCopiarCorreo(CORREO);
  if (!abierto) {
    return (
      <button type="button" className="contacto__abrir" aria-label="Mostrar contacto del creador" onClick={abrir}>
        <Icono nombre="persona" size={22} />
      </button>
    );
  }
  return (
    <aside className="contacto" aria-labelledby="contacto-titulo">
      <button type="button" className="contacto__ocultar" aria-label="Ocultar contacto" onClick={ocultar}><Icono nombre="x" size={18} /></button>
      <h2 id="contacto-titulo" className="contacto__titulo">Me llamo Yeray</h2>
      <p className="contacto__texto">Mantengo viva esta web. ¿Un error, una idea o quieres colaborar? Escríbeme.</p>
      <div className="contacto__acciones">
        <a className="contacto__boton contacto__boton--principal" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
          <Icono nombre="externo" size={16} /> LinkedIn
        </a>
        <button type="button" className="contacto__boton" onClick={correo.copiar}>
          <Icono nombre={correo.estado === "copiado" ? "check" : "correo"} size={16} /> {correo.estado === "copiado" ? "Correo copiado" : "Copiar correo"}
        </button>
      </div>
      {/* Siempre presente para que los lectores de pantalla anuncien el cambio. */}
      <span className={correo.estado === "manual" ? "contacto__aviso" : "sr-only"} role="status">
        {correo.estado === "copiado" ? "Correo copiado. Ya puedes pegarlo." : correo.estado === "manual" ? `Copia este correo: ${CORREO}` : ""}
      </span>
    </aside>
  );
}
