import { useState } from "react";
import { Segmentado } from "../../../../shared/Segmentado/Segmentado.tsx";
import type { Barra } from "../../services/comparacion.ts";
import type { Fila } from "../../services/recuento.ts";
import { BarrasVoto } from "../BarrasVoto/BarrasVoto.tsx";
import "../Comparativa/Comparativa.css";

const barrasDe = (filas: Fila[], nombre: (f: Fila) => string): Barra[] =>
  filas
    .map((f) => ({ nombre: nombre(f), total: f.total, favor: f.favor.length, contra: f.contra.length, aFavor: f.favor, enContra: f.contra }))
    .sort((a, b) => b.favor / b.total - a.favor / a.total || b.total - a.total);

interface Props {
  rival: string;
  gobernante: string;
  /** Qué votaron los demás a lo que presentó el partido elegido. */
  deLosDemas: Fila[];
  /** Qué votó el partido elegido a lo que presentaron otros. */
  alosDemas: Fila[];
}

/** El partido elegido, en los dos sentidos: cómo le votan y cómo vota. */
export function CaraACara({ rival, gobernante, deLosDemas, alosDemas }: Props) {
  const [vista, setVista] = useState("leVotan");
  const leVotan = vista === "leVotan";
  const gobierno = deLosDemas.find((f) => f.nombre === gobernante);
  return (
    <section className="comparativa" aria-labelledby="cara-titulo">
      <h2 id="cara-titulo" className="comparativa__titulo">{rival}, cara a cara con el Gobierno</h2>
      {gobierno && (
        <p className="comparativa__explica">
          El Gobierno ({gobernante}) votó <strong>en contra de {gobierno.contra.length}</strong> y <strong>a favor de {gobierno.favor.length}</strong> de las {gobierno.total} que presentó {rival}.
        </p>
      )}
      <Segmentado etiqueta="Sentido" opciones={[{ id: "leVotan", texto: "Cómo le votan" }, { id: "vota", texto: "Cómo vota" }]} valor={vista} onChange={setVista} />
      <p className="comparativa__explica">{leVotan ? `Cada barra es un partido: qué votó a lo que presentó ${rival}.` : `Cada barra es quien presentó: qué votó ${rival} a sus propuestas.`}</p>
      <BarrasVoto unidad={leVotan ? "votaciones" : "propuestas"}
        barras={leVotan ? barrasDe(deLosDemas, (f) => (f.nombre === gobernante ? `${f.nombre} (Gobierno)` : f.nombre)) : barrasDe(alosDemas, (f) => f.nombre)}
        titulo={(b, sentido) => (leVotan ? `${b.nombre} votó ${sentido} a ${rival}` : `${rival} votó ${sentido} a ${b.nombre}`)} />
    </section>
  );
}
