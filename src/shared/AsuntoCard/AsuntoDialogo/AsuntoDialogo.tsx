import { estadoActual, rutaActual } from "../../navegacion/navegacion.ts";
import { codigoDe } from "../../services/codigos.ts";
import { AYUDAS, SIN_PLENO } from "../../Etiqueta/estados.ts";
import { ESTADOS } from "../../Etiqueta/estados.ts";
import { EnlaceBoe } from "../../EnlaceBoe/EnlaceBoe.tsx";
import { Dialogo } from "../../Dialogo/Dialogo.tsx";
import { etiquetaDe } from "../../Etiqueta/etiquetaDe.ts";
import { Etiqueta } from "../../Etiqueta/Etiqueta.tsx";
import type { Asunto } from "../../services/asuntos.ts";
import { avisoSinPleno } from "../../services/avisoSinPleno.ts";
import { pasoVotado } from "../../services/pasoVotado.ts";
import { fechaLarga } from "../../services/format.ts";
import { VotoDetalle } from "../../VotoDetalle/VotoDetalle.tsx";
import { Totales } from "../Totales/Totales.tsx";
import { Expediente } from "./Expediente/Expediente.tsx";
import { PreguntarIA } from "../../PreguntarIA/PreguntarIA.tsx";
import { Compartir } from "../../Compartir/Compartir.tsx";
import { rutaDeFicha } from "../../services/enlaces.ts";
import { ComoMeAfecta } from "./ComoMeAfecta/ComoMeAfecta.tsx";
import "./AsuntoDialogo.css";

export function AsuntoDialogo({ asunto, onClose }: { asunto: Asunto; onClose: () => void }) {
  const estado = etiquetaDe(asunto);
  const etiquetas = (
    <>
      <Etiqueta tono={estado.tono} icono={estado.icono} ayuda={avisoSinPleno(asunto) ? SIN_PLENO : AYUDAS[asunto.estado]?.texto}>{estado.texto}</Etiqueta>
      <span className="muted">{asunto.clase} · {asunto.estado === "debate" ? "Publicado el" : "Votada el"} {fechaLarga(asunto.decisiva.fecha)}</span>
    </>
  );
  return (
    <Dialogo etiquetas={etiquetas} titulo={asunto.titulo} tono={ESTADOS[asunto.estado].tono} onClose={onClose}
      acciones={<>
        <Compartir ruta={rutaDeFicha("ley", codigoDe(asunto), estadoActual().desde ?? rutaActual().split("/")[0])} />
        <PreguntarIA politica pregunta={`¿Qué cambia con esto? «${asunto.oficial}» (España).${asunto.boeUrl ? ` Texto oficial: ${asunto.boeUrl}` : " No consta publicado en el BOE."} Votada el ${fechaLarga(asunto.decisiva.fecha)}.`} />
      </>}>
      <p>{asunto.explicacion}</p>
      <ComoMeAfecta id={asunto.id} />
      {avisoSinPleno(asunto) && (
        <>
          <p><strong>{avisoSinPleno(asunto)}</strong></p>
          <p className="muted"><strong>¿Qué significa?</strong> {SIN_PLENO}</p>
        </>
      )}
      {pasoVotado(asunto) && <p><strong>{pasoVotado(asunto)}</strong></p>}
      {asunto.boeUrl ? <EnlaceBoe url={asunto.boeUrl} /> : <p className="muted">Sin enlace al BOE: no llegó a publicarse como ley o no hemos podido identificar su publicación.</p>}
      {asunto.reparto ? <VotoDetalle votacion={asunto.reparto} /> : asunto.cifras ? <Totales cifras={asunto.cifras} /> : <p className="muted">No sabemos qué votó cada partido: las fuentes abiertas que usamos no traen esta votación. Puede estar en el Diario de Sesiones del Congreso.</p>}
      {asunto.clase === "Ley" && <Expediente id={asunto.id} />}
      <details className="asunto-dialogo__oficial">
        <summary>Nombre oficial y quién la propuso</summary>
        <p>{asunto.oficial}</p>
        <p className="muted">{asunto.autor}. El Grupo Mixto reúne partidos pequeños.</p>
      </details>
    </Dialogo>
  );
}
