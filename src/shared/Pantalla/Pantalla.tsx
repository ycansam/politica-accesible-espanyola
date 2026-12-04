import type { ReactNode } from "react";
import { PanelFiltros } from "./PanelFiltros/PanelFiltros.tsx";
import { Icono } from "../Icono/Icono.tsx";
import "./Pantalla.css";

interface Props {
  titulo: string;
  subtitulo: string;
  /** Qué se enseña aquí y en qué se diferencia de lo demás. */
  nota?: ReactNode;
  /** Filtros: en pantallas anchas van a la derecha en un panel desplegable que no se mueve. */
  filtros?: ReactNode;
  /** Cuántos filtros están aplicados. */
  activos?: number;
  /** Vuelve los filtros a como estaban; sin definir si no hay nada que quitar. */
  onRestablecer?: () => void;
  /** Contenido de lectura: columna estrecha en el centro, con aire a los lados. */
  centrado?: boolean;
  children: ReactNode;
}

export function Pantalla({ titulo, subtitulo, nota, filtros, activos = 0, onRestablecer, centrado = false, children }: Props) {
  const cabecera = (
    <header>
      <h1 className="pantalla__titulo">{titulo}</h1>
      <p className="pantalla__subtitulo">{subtitulo}</p>
      {nota && (
        <details className="pantalla__nota">
          <summary className="pantalla__nota-tag"><Icono nombre="info" size={16} />¿Qué se muestra aquí?</summary>
          <p className="pantalla__nota-texto">{nota}</p>
        </details>
      )}
    </header>
  );
  if (!filtros) return <section className="pantalla">{cabecera}{children}</section>;
  return (
    <section className="pantalla pantalla--lateral">
      <PanelFiltros activos={activos} onRestablecer={onRestablecer}>{filtros}</PanelFiltros>
      <div className={`pantalla pantalla__principal${centrado ? " pantalla__principal--centrado" : ""}`}>{cabecera}{children}</div>
    </section>
  );
}
