import { useId } from "react";
import { Icono } from "../../Icono/Icono.tsx";
import { Enlace } from "../../navegacion/Enlace.tsx";
import type { Pestana } from "../Cabecera.tsx";
import { useMenuLateral } from "./useMenuLateral.ts";
import "./MenuLateral.css";

/** Móvil: botón de hamburguesa y panel con las secciones que sale por la derecha. */
export function MenuLateral({ pestanas, activa, fecha }: { pestanas: Pestana[]; activa: string; fecha: string | null }) {
  const s = useMenuLateral();
  const titulo = useId();
  return (
    <>
      <button type="button" className="menu-lateral__abrir" aria-label="Abrir el menú" aria-haspopup="dialog" onClick={s.abrir}>
        <Icono nombre="mas" size={26} />
      </button>
      <dialog ref={s.ref} className="menu-lateral" aria-labelledby={titulo} onClick={(e) => { if (e.target === e.currentTarget) s.cerrar(); }}>
        <div className="menu-lateral__panel">
          <div className="menu-lateral__arriba">
            <h2 id={titulo}>Menú</h2>
            <button type="button" className="menu-lateral__cerrar" aria-label="Cerrar" onClick={s.cerrar}><Icono nombre="x" /></button>
          </div>
          {/* Cualquier enlace pulsado cierra el panel. */}
          <nav aria-label="Secciones">
            <ul className="menu-lateral__lista" onClick={s.cerrar}>
              {pestanas.map((p) => (
                <li key={p.id}>
                  <Enlace ruta={p.id} aria-current={p.id === activa ? "page" : undefined}><Icono nombre={p.icono} size={22} />{p.texto}</Enlace>
                </li>
              ))}
              <li><Enlace ruta="legal" aria-current={activa === "legal" ? "page" : undefined}><Icono nombre="info" size={22} />Aviso legal y privacidad</Enlace></li>
            </ul>
          </nav>
          {fecha && <p className="menu-lateral__fecha muted">Datos al {fecha}</p>}
        </div>
      </dialog>
    </>
  );
}
