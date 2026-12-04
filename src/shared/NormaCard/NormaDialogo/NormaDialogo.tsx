import { estadoActual, rutaActual } from "../../navegacion/navegacion.ts";
import { Dialogo } from "../../Dialogo/Dialogo.tsx";
import { etiquetaDe } from "../../Etiqueta/etiquetaDe.ts";
import { Etiqueta } from "../../Etiqueta/Etiqueta.tsx";
import { tonoDeRango } from "../../Etiqueta/tipos.ts";
import { useDataset } from "../../data/useDataset.ts";
import { gobiernoDe } from "../../gobiernos.ts";
import { Icono } from "../../Icono/Icono.tsx";
import { fechaLarga } from "../../services/format.ts";
import { TIPOS, tituloSencillo } from "../../services/lenguaje.ts";
import type { Norma } from "../../types.ts";
import { VotoDetalle } from "../../VotoDetalle/VotoDetalle.tsx";
import { Expediente } from "../../AsuntoCard/AsuntoDialogo/Expediente/Expediente.tsx";
import { PreguntarIA } from "../../PreguntarIA/PreguntarIA.tsx";
import { Compartir } from "../../Compartir/Compartir.tsx";
import { rutaDeFicha } from "../../services/enlaces.ts";
import { ComoMeAfecta } from "../../AsuntoCard/AsuntoDialogo/ComoMeAfecta/ComoMeAfecta.tsx";
import "./NormaDialogo.css";

export function NormaDialogo({ norma, onClose }: { norma: Norma; onClose: () => void }) {
  const asuntos = useDataset().asuntosPorNorma.get(norma.id) ?? [];
  const tipo = TIPOS[norma.rango];
  const gobierno = gobiernoDe(norma.disposicion);
  const etiquetas = (
    <>
      <Etiqueta tono={tonoDeRango(norma.rango)}>{tipo.nombre}</Etiqueta>
      <span className="muted">{gobierno.partido === "—" ? gobierno.presidente : `Gobierno de ${gobierno.presidente} (${gobierno.partido})`}</span>
    </>
  );
  return (
    <Dialogo etiquetas={etiquetas} titulo={tituloSencillo(norma.titulo)} onClose={onClose}
      acciones={<>
        <Compartir ruta={rutaDeFicha("norma", norma.id, estadoActual().desde ?? rutaActual().split("/")[0])} />
        <PreguntarIA pregunta={`¿Qué cambia con esto? «${norma.titulo}» (España). Texto oficial: ${norma.url}`} />
      </>}>
      <p>{tipo.nombre}: {tipo.explicacion}</p>
      <p>Publicada el {fechaLarga(norma.publicacion)}{norma.vigencia && ` · Se aplica desde el ${fechaLarga(norma.vigencia)}`}</p>
      <a className="norma-dialogo__boe" href={norma.url} target="_blank" rel="noreferrer">Leer el texto completo en el BOE <Icono nombre="externo" size={16} /></a>
      <p className="muted">Nombre oficial: {norma.titulo}</p>
      {asuntos.map((a) => {
        const estado = etiquetaDe(a);
        return (
          <section key={a.id} className="norma-dialogo__voto">
            <h3>Cómo se votó en el Congreso</h3>
            <Etiqueta tono={estado.tono} icono={estado.icono}>{estado.texto}</Etiqueta>
            <p>{a.explicacion}</p>
            <ComoMeAfecta id={a.id} />
            {a.reparto ? <VotoDetalle votacion={a.reparto} /> : <p className="muted">No hay información suficiente sobre la votación.</p>}
            {a.clase === "Ley" && <Expediente id={a.id} />}
          </section>
        );
      })}
    </Dialogo>
  );
}
