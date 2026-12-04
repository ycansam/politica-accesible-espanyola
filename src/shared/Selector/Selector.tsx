import type { ReactNode } from "react";
import { Icono } from "../Icono/Icono.tsx";
import { useDesplegable } from "./useDesplegable.ts";
import "./Selector.css";

interface Props {
  etiqueta: string;
  opciones: { id: string; texto: string }[];
  valor: string;
  onChange: (id: string) => void;
  /** Adorno delante de cada opción, como el color de un partido. */
  marca?: (id: string) => ReactNode;
}

export function Selector({ etiqueta, opciones, valor, onChange, marca }: Props) {
  const d = useDesplegable();
  const elegida = opciones.find((o) => o.id === valor)?.texto ?? "";
  return (
    <div className={`selector${d.abierto ? " selector--abierto" : ""}${d.arriba ? " selector--arriba" : ""}`} ref={d.raiz} onKeyDown={d.teclas}>
      <span className="selector__etiqueta">{etiqueta}</span>
      <button ref={d.boton} type="button" className="selector__boton" aria-haspopup="listbox" aria-expanded={d.abierto}
        aria-label={`${etiqueta}: ${elegida}`} onClick={d.alternar}>
        {marca?.(valor)}
        <span>{elegida}</span>
        <span className="selector__flecha"><Icono nombre="der" size={18} /></span>
      </button>
      <ul className="selector__lista" role="listbox" aria-label={etiqueta}>
        {opciones.map((o) => (
          <li key={o.id}>
            <button type="button" role="option" aria-selected={o.id === valor} onClick={() => { onChange(o.id); d.cerrar(); }}>
              {marca?.(o.id)}
              <span>{o.texto}</span>
              {o.id === valor && <Icono nombre="check" size={16} />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
