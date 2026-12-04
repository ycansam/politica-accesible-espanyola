import type { Fila } from "../../services/recuento.ts";
import { TablaVotos } from "../TablaVotos/TablaVotos.tsx";
import { TODOS, type Resumen } from "../../services/resumen.ts";
import { Reparto } from "./Reparto/Reparto.tsx";
import "./Bloque.css";

interface Props {
  resumen: Resumen;
  presidente: string;
  partido: string;
  rival: string;
  deLosDemas: Fila[];
  alosDemas: Fila[];
}

/** El resultado del periodo y, después, un partido cara a cara con el del Gobierno. */
export function Bloque({ resumen, presidente, partido, rival, deLosDemas, alosDemas }: Props) {
  const todos = rival === TODOS;
  return (
    <>
      <Reparto total={resumen.cifras[0]!.valor} partes={resumen.cifras.slice(1)} />
      <h2 className="bloque__titulo">Un partido frente al Gobierno de {presidente}</h2>
      <h3 className="bloque__subtitulo">Qué votó {todos ? "cada partido" : rival} a lo que presentó el Gobierno</h3>
      <TablaVotos filas={resumen.oposicion.filter((f) => todos || f.nombre === rival)} frase={(f) => `${f.nombre} votó en contra de ${f.contra.length} de ${f.total}`} />
      <h3 className="bloque__subtitulo">Qué votó el Gobierno ({partido}) a lo que presentó {todos ? "cada uno" : rival}</h3>
      <TablaVotos filas={resumen.gobernante.filter((f) => todos || f.nombre === rival).map((f) => (todos ? f : { ...f, nombre: `Gobierno (${partido})` }))}
        frase={(f) => `De ${f.total} que presentó ${todos ? f.nombre : rival}, el Gobierno (${partido}) votó en contra de ${f.contra.length}`} />
      {!todos && (
        <>
          <h2 className="bloque__titulo">{rival} y los demás partidos</h2>
          <h3 className="bloque__subtitulo">Qué votaron los demás a lo que presentó {rival}</h3>
          <TablaVotos filas={deLosDemas} frase={(f) => `${f.nombre} votó en contra de ${f.contra.length} de ${f.total}`} />
          <h3 className="bloque__subtitulo">Qué votó {rival} a lo que presentaron otros</h3>
          <TablaVotos filas={alosDemas} frase={(f) => `De ${f.total} que presentó ${f.nombre}, ${rival} votó en contra de ${f.contra.length}`} />
        </>
      )}
    </>
  );
}
