import type { ReactNode } from "react";
import { Icono } from "../Icono/Icono.tsx";
import { useDialogo } from "./useDialogo.ts";
import "./Dialogo.css";

interface Props {
  etiquetas: ReactNode;
  titulo: string;
  /** Botones que deben estar a mano nada más abrir y mientras se lee. */
  acciones?: ReactNode;
  tono?: "ok" | "ko" | "wait";
  onClose: () => void;
  children: ReactNode;
}

export function Dialogo({ etiquetas, titulo, acciones, tono, onClose, children }: Props) {
  const s = useDialogo();
  return (
    <dialog ref={s.ref} className={`dialogo${tono ? ` dialogo--${tono}` : ""}`} aria-labelledby={s.tituloId}
      onClose={onClose} onCancel={(e) => { if (e.target === e.currentTarget) { e.preventDefault(); s.cerrar(); } }} onClick={(e) => { if (e.target === e.currentTarget) s.cerrar(); }}>
      <div className="dialogo__caja" ref={s.caja} tabIndex={-1}>
        <header className="dialogo__cabecera">
          <div className="dialogo__etiquetas">{etiquetas}</div>
          {acciones && <div className="dialogo__acciones">{acciones}</div>}
          <button className="dialogo__cerrar" aria-label="Cerrar" onClick={s.cerrar}>
            <Icono nombre="x" /><span className="dialogo__cerrar-texto">Cerrar</span>
          </button>
        </header>
        <div className="dialogo__cuerpo">
          <h2 className="dialogo__titulo" id={s.tituloId}>{titulo}</h2>
          {children}
        </div>
      </div>
    </dialog>
  );
}
