import { codigoDe } from "../services/codigos.ts";
import { AYUDAS, SIN_PLENO } from "../Etiqueta/estados.ts";
import { EnlaceBoe } from "../EnlaceBoe/EnlaceBoe.tsx";
import { avisoSinPleno } from "../services/avisoSinPleno.ts";
import { pasoVotado } from "../services/pasoVotado.ts";
import { etiquetaDe } from "../Etiqueta/etiquetaDe.ts";
import { Etiqueta } from "../Etiqueta/Etiqueta.tsx";
import type { Asunto } from "../services/asuntos.ts";
import { ladosDe } from "../services/protagonistas.ts";
import { fechaCorta } from "../services/format.ts";
import { totalesPorBando } from "../services/posturas.ts";
import { Totales } from "./Totales/Totales.tsx";
import { Cifras } from "./Cifras/Cifras.tsx";
import { abrirFicha } from "../navegacion/navegacion.ts";
import { IconoTema } from "../IconoTema/IconoTema.tsx";
import "./AsuntoCard.css";

export function AsuntoCard({ asunto }: { asunto: Asunto }) {
  const estado = etiquetaDe(asunto);
  const { reparto } = asunto;
  const lados = ladosDe(asunto);
  return (
    <>
      <div className="asunto-tarjeta">
      <button className="asunto-card" aria-haspopup="dialog" onClick={() => abrirFicha("ley", codigoDe(asunto))}>
        <span className="asunto-card__arriba">
          <Etiqueta tono={estado.tono} icono={estado.icono} ayuda={avisoSinPleno(asunto) ? SIN_PLENO : AYUDAS[asunto.estado]?.texto}>{estado.texto}</Etiqueta>
          <span className="muted">{fechaCorta(asunto.fecha)}</span>
        </span>
        <span className="asunto-card__titulo" title={asunto.titulo}>{asunto.titulo}</span>
        <span className="asunto-card__pie">
          <span className="muted">{asunto.autor}</span>
          {pasoVotado(asunto) && <span className="asunto-card__paso">{pasoVotado(asunto)}</span>}
          {!reparto && asunto.cifras ? <Totales cifras={asunto.cifras} />
            : !reparto ? <span className="muted">Sin datos de la votación en las fuentes abiertas</span>
            : reparto.asentimiento ? <span>Aprobada sin votación: nadie se opuso</span>
            : <Cifras totales={totalesPorBando(reparto)} lados={lados} />}
          <span className="muted asunto-card__tema"><IconoTema tema={asunto.tema} size={16} />{asunto.tema} · {asunto.clase}</span>
        </span>
      </button>
      {asunto.boeUrl && <EnlaceBoe url={asunto.boeUrl} />}
      </div>
    </>
  );
}
