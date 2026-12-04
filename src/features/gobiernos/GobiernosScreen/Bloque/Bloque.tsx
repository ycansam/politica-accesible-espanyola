import type { ReactNode } from "react";
import type { Fila } from "../../services/recuento.ts";
import { TODOS, type Resumen } from "../../services/resumen.ts";
import { BarrasVoto } from "../BarrasVoto/BarrasVoto.tsx";
import { CaraACara } from "../CaraACara/CaraACara.tsx";
import { Reparto } from "./Reparto/Reparto.tsx";
import "../Comparativa/Comparativa.css";

interface Props {
  resumen: Resumen;
  partido: string;
  rival: string;
  deLosDemas: Fila[];
  alosDemas: Fila[];
  /** Va entre el resultado y el detalle. */
  children?: ReactNode;
}

/** El resultado del periodo, lo que se le pase (el gráfico) y el detalle del partido elegido. */
export function Bloque({ resumen, partido, rival, deLosDemas, alosDemas, children }: Props) {
  return (
    <>
      <Reparto total={resumen.cifras[0]!.valor} partes={resumen.cifras.slice(1)} />
      {children}
      {rival !== TODOS ? (
        <CaraACara key={rival} rival={rival} gobernante={partido} deLosDemas={deLosDemas} alosDemas={alosDemas} />
      ) : (
        <section className="comparativa" aria-labelledby="gobierno-voto">
          <h2 id="gobierno-voto" className="comparativa__titulo">Qué votó el Gobierno ({partido}) a lo que presentaron otros</h2>
          <BarrasVoto unidad="propuestas" titulo={(b, sentido) => `El Gobierno votó ${sentido} a ${b.nombre}`}
            barras={resumen.gobernante.map((f) => ({ nombre: f.nombre, total: f.total, favor: f.favor.length, contra: f.contra.length, aFavor: f.favor, enContra: f.contra }))} />
        </section>
      )}
    </>
  );
}
