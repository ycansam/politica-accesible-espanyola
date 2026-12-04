import { Etiqueta } from "../../../../../../shared/Etiqueta/Etiqueta.tsx";
import { tonoDeRango } from "../../../../../../shared/Etiqueta/tipos.ts";
import { abrirFicha } from "../../../../../../shared/navegacion/navegacion.ts";
import { TIPOS, tituloSencillo } from "../../../../../../shared/services/lenguaje.ts";
import type { Norma } from "../../../../../../shared/types.ts";
import "./FilaNorma.css";

export function FilaNorma({ norma }: { norma: Norma }) {
  return (
    <li>
      <button className="fila-norma" aria-haspopup="dialog" onClick={() => abrirFicha("norma", norma.id)}>
        <Etiqueta tono={tonoDeRango(norma.rango)}>{TIPOS[norma.rango].nombre}</Etiqueta>
        <span className="fila-norma__titulo">{tituloSencillo(norma.titulo)}</span>
      </button>
    </li>
  );
}
