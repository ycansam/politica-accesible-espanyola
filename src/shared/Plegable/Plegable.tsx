import { useId, useState, type ReactNode } from "react";
import { Icono } from "../Icono/Icono.tsx";
import "./Plegable.css";

interface Props {
  titulo: string;
  /** Lo elegido, para saberlo también con el apartado plegado. */
  resumen: string;
  children: ReactNode;
}

export function Plegable({ titulo, resumen, children }: Props) {
  const [abierto, setAbierto] = useState(true);
  const id = useId();
  return (
    <div className={`plegable${abierto ? " plegable--abierto" : ""}`}>
      <button type="button" className="plegable__boton" aria-expanded={abierto} aria-controls={id} onClick={() => setAbierto(!abierto)}>
        <span className="plegable__titulo">{titulo}</span>
        {!abierto && <span className="plegable__resumen">{resumen}</span>}
        <span className="plegable__flecha"><Icono nombre="der" size={18} /></span>
      </button>
      <div id={id} className="plegable__cuerpo" inert={!abierto}>
        <div>{children}</div>
      </div>
    </div>
  );
}
