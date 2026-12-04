import { codigoDe } from "../../../../shared/services/codigos.ts";
import { Etiqueta } from "../../../../shared/Etiqueta/Etiqueta.tsx";
import { etiquetaDe } from "../../../../shared/Etiqueta/etiquetaDe.ts";
import type { Asunto } from "../../../../shared/services/asuntos.ts";
import { Enlace } from "../../../../shared/navegacion/Enlace.tsx";
import { abrirFicha } from "../../../../shared/navegacion/navegacion.ts";
import { rutaDeFicha } from "../../../../shared/services/enlaces.ts";
import { fechaCorta } from "../../../../shared/services/format.ts";
import "./Resumen.css";

/** Una lista corta: una línea por ley; al pulsarla se abre su ficha. */
export function Resumen({ titulo, asuntos }: { titulo: string; asuntos: Asunto[] }) {
  if (!asuntos.length) return null;
  return (
    <section className="resumen">
      <h2 className="resumen__titulo">{titulo}</h2>
      <ul className="resumen__lista">
        {asuntos.map((a) => {
          const estado = etiquetaDe(a);
          return (
            <li key={a.id}>
              <Enlace className="resumen__fila" ruta={rutaDeFicha("ley", codigoDe(a))} alPulsar={() => abrirFicha("ley", codigoDe(a))}>
                <strong>{a.titulo}</strong>
                <Etiqueta tono={estado.tono} icono={estado.icono}>{estado.texto}</Etiqueta>
                <span className="muted">{fechaCorta(a.fecha)}</span>
              </Enlace>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
