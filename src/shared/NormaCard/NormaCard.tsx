import { useDataset } from "../data/useDataset.ts";
import { etiquetaDe } from "../Etiqueta/etiquetaDe.ts";
import { Etiqueta } from "../Etiqueta/Etiqueta.tsx";
import { tonoDeRango } from "../Etiqueta/tipos.ts";
import { fechaCorta } from "../services/format.ts";
import { TIPOS, tituloSencillo } from "../services/lenguaje.ts";
import type { Norma } from "../types.ts";
import { abrirFicha } from "../navegacion/navegacion.ts";
import "./NormaCard.css";

export function NormaCard({ norma }: { norma: Norma }) {
  const asunto = useDataset().asuntosPorNorma.get(norma.id)?.[0];
  const titulo = tituloSencillo(norma.titulo);
  return (
    <>
      <button className="norma-card" aria-haspopup="dialog" onClick={() => abrirFicha("norma", norma.id)}>
        <span className="norma-card__arriba">
          <Etiqueta tono={tonoDeRango(norma.rango)}>{TIPOS[norma.rango].nombre}</Etiqueta>
          <span className="muted">{fechaCorta(norma.publicacion)}</span>
        </span>
        <span className="norma-card__titulo" title={titulo}>{titulo}</span>
        <span className="norma-card__pie">
          {norma.vigencia && <span className="muted">Se aplica desde el {fechaCorta(norma.vigencia)}</span>}
          {asunto && <Etiqueta tono={etiquetaDe(asunto).tono} icono={etiquetaDe(asunto).icono}>Votada: {etiquetaDe(asunto).texto.toLowerCase()}</Etiqueta>}
        </span>
      </button>
    </>
  );
}
