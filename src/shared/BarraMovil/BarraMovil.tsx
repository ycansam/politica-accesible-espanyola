import { Icono } from "../Icono/Icono.tsx";
import type { Pestana } from "../Cabecera/Cabecera.tsx";
import { Enlace } from "../navegacion/Enlace.tsx";
import { useMenu } from "./useMenu.ts";
import "./BarraMovil.css";

/** Las que caben en la barra; el resto, en el menú. */
const A_MANO = 4;

/**
 * Móvil: secciones y menú abajo, donde llega el pulgar. «Menú» queda a la derecha y su hoja sube desde ahí,
 * con «Cerrar» en el mismo sitio: se abre y se cierra sin mover la mano.
 */
export function BarraMovil({ pestanas, activa, fecha }: { pestanas: Pestana[]; activa: string; fecha: string | null }) {
  const s = useMenu();
  const actual = (id: string) => (id === activa ? "page" : undefined);
  const enMenu = [{ id: "", texto: "Inicio", icono: "inicio" }, ...pestanas, { id: "legal", texto: "Aviso legal", icono: "info" }] satisfies Pestana[];
  const fuera = !pestanas.slice(0, A_MANO).some((p) => p.id === activa) && activa !== "inicio";
  return (
    <>
      <nav className="barra-movil" aria-label="Secciones">
        {pestanas.slice(0, A_MANO).map((p) => (
          <Enlace key={p.id} className="barra-movil__boton" ruta={p.id} aria-current={actual(p.id)}><Icono nombre={p.icono} size={24} />{p.corto ?? p.texto}</Enlace>
        ))}
        <button type="button" className={`barra-movil__boton${fuera ? " barra-movil__boton--activo" : ""}`} aria-haspopup="dialog" onClick={s.abrir}><Icono nombre="mas" size={24} />Menú</button>
      </nav>
      <dialog ref={s.ref} className="menu-movil" aria-label="Menú" onClick={(e) => { if (e.target === e.currentTarget) s.cerrar(); }}>
        <div className="menu-movil__hoja">
          {/* Cualquier enlace pulsado cierra la hoja. */}
          <ul className="menu-movil__lista" onClick={s.cerrar}>
            {enMenu.map((p) => (
              <li key={p.id}><Enlace ruta={p.id} aria-current={actual(p.id || "inicio")}><Icono nombre={p.icono} size={22} />{p.texto}</Enlace></li>
            ))}
          </ul>
          <div className="menu-movil__pie">
            <span className="muted">{fecha && `Datos al ${fecha}`}</span>
            <button type="button" className="barra-movil__boton" onClick={s.cerrar}><Icono nombre="x" size={24} />Cerrar</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
