import { useState } from "react";
import type { Asunto } from "../../../../shared/services/asuntos.ts";
import { Segmentado } from "../../../../shared/Segmentado/Segmentado.tsx";
import { comparar, type Pregunta } from "../../services/comparacion.ts";
import { BarrasVoto } from "../BarrasVoto/BarrasVoto.tsx";
import "./Comparativa.css";

const PREGUNTAS: { id: Pregunta; texto: string; titular: string; explica: string }[] = [
  { id: "gobierno", texto: "Apoyo al Gobierno", titular: "¿Quién apoya al Gobierno?", explica: "Cada barra es un partido: qué votó a lo que presentó el Gobierno." },
  { id: "aprobado", texto: "Lo aprobado", titular: "¿Quién apoyó lo que salió adelante?", explica: "Solo lo aprobado. Cada barra es un partido: cuánto votó a favor y cuánto en contra." },
  { id: "caido", texto: "Lo rechazado", titular: "¿Quién votó en contra de lo que se rechazó?", explica: "Solo lo rechazado. Arriba, quienes más veces votaron en contra. Eso no significa que su voto fuera el decisivo." },
  { id: "recibido", texto: "Apoyo a sus propuestas", titular: "¿Quién consigue apoyos para lo que propone?", explica: "Cada barra es quien propone: qué le votaron los demás partidos. Con pocos votos, el porcentaje dice poco." },
];

export function Comparativa({ asuntos, gobernante, resaltado }: { asuntos: Asunto[]; gobernante: string; resaltado: string }) {
  const [pregunta, setPregunta] = useState<Pregunta>("gobierno");
  const recibido = pregunta === "recibido";
  const actual = PREGUNTAS.find((p) => p.id === pregunta)!;
  return (
    <section className="comparativa" aria-labelledby="comparativa-titulo">
      <h2 id="comparativa-titulo" className="comparativa__titulo">Comparar partidos</h2>
      <Segmentado etiqueta="Qué comparar" opciones={PREGUNTAS} valor={pregunta} onChange={(v) => setPregunta(v as Pregunta)} />
      <h3 className="comparativa__pregunta">{actual.titular}</h3>
      <p className="comparativa__explica">{actual.explica} Pulsa un porcentaje para ver las leyes.</p>
      <BarrasVoto barras={comparar(asuntos, pregunta, gobernante)} resaltado={resaltado}
        unidad={recibido ? "votos de otros partidos" : "votaciones"}
        titulo={(b, sentido) => (recibido ? `Lo que presentó ${b.nombre}: con algún voto ${sentido}` : `${b.nombre}: votó ${sentido}`)} />
    </section>
  );
}
