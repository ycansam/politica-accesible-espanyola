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
  const filas = leVotan ? deLosDemas : alosDemas;
  const suma = (n: (f: Fila) => number) => filas.reduce((t, f) => t + n(f), 0);
  const totales = { favor: suma((f) => f.favor.length), contra: suma((f) => f.contra.length), todas: suma((f) => f.total) };
  const resto = totales.todas - totales.favor - totales.contra;
  return (
    <section className="comparativa" aria-labelledby="cara-titulo">
      <h2 id="cara-titulo" className="comparativa__titulo">{rival}, cara a cara con otros partidos</h2>
      {gobierno && (
        <p className="comparativa__explica">
          El Gobierno ({gobernante}) votó <strong>en contra de {gobierno.contra.length}</strong> y <strong>a favor de {gobierno.favor.length}</strong> de las {gobierno.total} que presentó {rival}.
        </p>
      )}
      <Segmentado etiqueta="Sentido" opciones={[{ id: "leVotan", texto: "Cómo le votan" }, { id: "vota", texto: "Cómo vota" }]} valor={vista} onChange={setVista} />
      <p className="comparativa__explica">{leVotan ? `Cada barra es un partido: qué votó a lo que presentó ${rival}.` : `Cada barra es quien presentó: qué votó ${rival} a sus propuestas.`}</p>
      <dl className="comparativa__totales">
        <div className="comparativa__total--contra"><dt>{leVotan ? "Veces que le votaron en contra" : "Veces que votó en contra"}</dt><dd>{totales.contra.toLocaleString("es-ES")}</dd></div>
        <div className="comparativa__total--favor"><dt>{leVotan ? "Veces que le votaron a favor" : "Veces que votó a favor"}</dt><dd>{totales.favor.toLocaleString("es-ES")}</dd></div>
        <div className="comparativa__total--resto"><dt>Abstención, dividido o sin voto</dt><dd>{resto.toLocaleString("es-ES")}</dd></div>
      </dl>
      <p className="comparativa__explica">
        {leVotan ? "Suma el voto de cada partido a cada propuesta: una misma ley cuenta una vez por partido." : "Suma sus votos a las propuestas de todos los demás."}
      </p>
      <BarrasVoto unidad={leVotan ? "votaciones" : "propuestas"}
        barras={leVotan ? barrasDe(deLosDemas, (f) => (f.nombre === gobernante ? `${f.nombre} (Gobierno)` : f.nombre)) : barrasDe(alosDemas, (f) => f.nombre)}
        titulo={(b, sentido) => (leVotan ? `${b.nombre} votó ${sentido} a ${rival}` : `${rival} votó ${sentido} a ${b.nombre}`)} />
    </section>
  );
}
