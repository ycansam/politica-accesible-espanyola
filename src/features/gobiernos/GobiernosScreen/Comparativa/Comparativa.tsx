import { useState } from "react";
import { colorDePartido } from "../../../../shared/services/grupos.ts";
import { Selector } from "../../../../shared/Selector/Selector.tsx";
import type { Asunto } from "../../../../shared/services/asuntos.ts";
import { Segmentado } from "../../../../shared/Segmentado/Segmentado.tsx";
import { autoresDeLoCaido, comparar, propuestasDe, rechazos, type Pregunta } from "../../services/comparacion.ts";
import { TODOS } from "../../services/resumen.ts";
import { BarrasVoto } from "../BarrasVoto/BarrasVoto.tsx";
import "./Comparativa.css";

const PREGUNTAS: { id: Pregunta; texto: string; titular: string; explica: string }[] = [
  { id: "gobierno", texto: "Apoyo al Gobierno", titular: "¿Quién apoya al Gobierno?", explica: "Solo lo que presentó el Gobierno, haya salido o no. Cada barra es un partido: qué parte votó a favor, qué parte en contra y, en gris, cuando se abstuvo, se dividió o no votó." },
  { id: "aprobado", texto: "Lo aprobado", titular: "¿Quién apoyó lo que salió adelante?", explica: "Solo lo que acabó aprobado, lo propusiera quien lo propusiera. Un partido puede haber votado en contra de algo que salió igualmente." },
  { id: "caido", texto: "Lo que le tumbaron", titular: "¿Quién tumbó las propuestas del Gobierno?", explica: "Solo lo que presentó el Gobierno y se rechazó. Cada barra dice en cuántas votó en contra ese partido; el total es el mismo para todos. El partido del Gobierno no aparece, porque es quien propone." },
  { id: "caidoTodo", texto: "Todo lo que cayó", titular: "¿Quién quiso tumbar lo que acabó cayendo?", explica: "Elige quién propuso y mira lo que se le rechazó. Rojo: el partido quería tumbarlas, y así fue. Verde: quería aprobarlas, pero no salieron. Gris: ni una cosa ni otra." },
  { id: "recibido", texto: "Apoyo a sus propuestas", titular: "¿Quién consigue apoyos para lo que propone?", explica: "Cada barra es quien propone: qué le votaron los demás partidos. Con pocos votos, el porcentaje dice poco." },
];

const SIN_DECIDIR = "Votar en contra no significa que su voto fuera el decisivo, y no se cuentan las enmiendas, que cambian partes de un texto pero no lo tumban.";

/** Lo que hace falta saber para no leer mal las cifras de lo rechazado. */
function contexto(pregunta: Pregunta, asuntos: Asunto[]): string | null {
  const r = rechazos(asuntos);
  const legislaturas = "Si hay varias legislaturas, no todos los partidos estaban en todas.";
  if (pregunta === "caido") return `Al Gobierno le rechazaron ${r.gobierno}; ${r.gobiernoConVotos} tienen el voto de cada partido y son las que ves. Otras ${r.gobiernoSinTerminar} se quedaron sin terminar y no cuentan como rechazadas. ${SIN_DECIDIR} ${legislaturas}`;
  return null;
}

/** El color del partido que propuso. */
const punto = (nombre: string) => (
  <span className="comparativa__punto" aria-hidden="true" style={{ background: nombre ? colorDePartido(nombre) : "var(--line-strong)" }} />
);

export function Comparativa({ asuntos, gobernante, resaltado, ausentes }: { asuntos: Asunto[]; gobernante: string; resaltado: string; ausentes: { nombre: string; motivo: string }[] }) {
  const [pregunta, setPregunta] = useState<Pregunta>("gobierno");
  const recibido = pregunta === "recibido";
  const actual = PREGUNTAS.find((p) => p.id === pregunta)!;
  const porAutor = pregunta === "caidoTodo";
  const [elegido, setElegido] = useState("");
  // El partido elegido en el filtro no se ofrece como proponente: no se compara consigo mismo.
  const autores = porAutor ? autoresDeLoCaido(asuntos, gobernante).filter((x) => x.nombre !== resaltado) : [];
  // Siempre hay uno elegido: si no tiene propuestas en lo que se mira, el que más tenga.
  const autor = autores.find((a) => a.nombre === elegido) ?? autores[0];
  const vistos = autor ? propuestasDe(asuntos, autor.nombre, gobernante) : asuntos;
  // Quien propone no se compara consigo mismo.
  const barras = comparar(vistos, pregunta, gobernante).filter((b) => b.nombre !== autor?.nombre);
  const nota = autor ? `Ves lo rechazado que propuso ${autor.nombre}: ${autor.total} en total. Quien propone no aparece en la comparación. Bajo cada partido, en cuántas de esas votaciones participó. ${SIN_DECIDIR}` : contexto(pregunta, asuntos);
  const tumbado = pregunta === "caido";
  return (
    <section className="comparativa" aria-labelledby="comparativa-titulo">
      <h2 id="comparativa-titulo" className="comparativa__titulo">Comparar partidos</h2>
      <Segmentado etiqueta="Qué comparar" opciones={PREGUNTAS} valor={pregunta} onChange={(v) => setPregunta(v as Pregunta)} />
      <h3 className="comparativa__pregunta">{actual.titular}</h3>
      <p className="comparativa__explica">{actual.explica} Pulsa una cifra o un porcentaje para ver las leyes.</p>
      {porAutor && (
        <div className="comparativa__autor">
          <Selector etiqueta="Propuestas de" valor={autor?.nombre ?? ""} onChange={setElegido} marca={punto}
            opciones={autores.map((a) => ({ id: a.nombre, texto: `${a.nombre.replace(/^el /, "El ")} (${a.total})` }))} />
        </div>
      )}
      {nota && <p className="comparativa__nota">{nota}</p>}
      <BarrasVoto lados={pregunta === "caidoTodo" ? ["quería aprobarlo", "quería tumbarlo"] : undefined} barras={barras} resaltado={resaltado === TODOS ? undefined : resaltado} ausentes={porAutor || recibido ? undefined : ausentes} medida={tumbado ? (b) => `En contra de ${b.contra} de ${b.total}` : undefined}
        unidad={recibido ? "votos de otros partidos" : "votaciones"}
        titulo={(b, sentido) => (pregunta === "caido" ? `Tumbadas al Gobierno con el voto en contra de ${b.nombre}` : pregunta === "caidoTodo" ? `Rechazado a ${autor?.nombre}: ${b.nombre} ${sentido}` : recibido ? `Lo que presentó ${b.nombre}: con algún voto ${sentido}` : `${b.nombre}: votó ${sentido}`)} />
    </section>
  );
}
