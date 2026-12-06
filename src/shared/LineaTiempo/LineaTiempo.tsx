import { useEffect, useRef, type CSSProperties } from "react";
import { mandatoDe, type Gobierno, type Mandato } from "../gobiernos.ts";
import { agrupar } from "../services/agrupar.ts";
import { mesAnio, mesLargo } from "./mesAnio.ts";
import { avance } from "./avance.ts";
import { huecos, textoHueco } from "./huecos.ts";
import { useBarraAlDeslizar } from "./useBarraAlDeslizar.ts";
import { Globo } from "./Globo/Globo.tsx";
import { useHayMas } from "./useHayMas.ts";
import { useGlobo } from "./Globo/useGlobo.ts";
import { useSuave } from "./useSuave.ts";
import { useFechaVisible } from "./useFechaVisible.ts";
import { useVerActual } from "./useVerActual.ts";
import "./LineaTiempo.css";

interface Props {
  /** Del más nuevo al más antiguo, solo los que tienen datos. */
  mandatos: Mandato[];
  /** Pulsar un mandato lleva la lista hasta él; "" vuelve a la actualidad. */
  onSaltar: (id: string) => void;
  /** Avisa de la fecha que se está viendo en la lista. */
  onFecha?: (fecha: string) => void;
}

const anteriores = (g: Gobierno) => g.partido === "—";
/** Siempre de lo más reciente a lo más antiguo, como la línea. */
const anios = (m: Mandato) =>
  anteriores(m.gobierno) ? "Antes de 1976" : `${m.hasta ? mesAnio(m.hasta) : "Hoy"} – ${mesAnio(m.desde)}`;
/** Para lectores de pantalla: "2023.11" suena mal, el mes con letra no. */
const dicho = (m: Mandato) =>
  anteriores(m.gobierno) ? "Antes de 1976" : `De ${mesLargo(m.desde)} a ${m.hasta ? mesLargo(m.hasta) : "hoy"}`;

/** Cómo llegó el gobierno y, si las hubo, cuándo estuvieron las Cortes disueltas. */
const descripcion = (m: Mandato, hoy: string) => {
  const sin = huecos(m, hoy);
  return sin.length ? `${m.motivo} Con las Cortes disueltas por elecciones: ${sin.map((h) => textoHueco(h, hoy)).join(" y ")}.` : m.motivo;
};

export function LineaTiempo({ mandatos, onSaltar, onFecha }: Props) {
  const linea = useRef<HTMLElement>(null);
  const fecha = useFechaVisible(linea);
  const globo = useGlobo(linea);
  const hoy = new Date().toISOString().slice(0, 10);
  const lleno = useSuave((fecha ? avance(fecha, mandatos, hoy) : 0) * mandatos.length);
  const actual = fecha ? mandatoDe(fecha).id : mandatos[0]?.id;
  useVerActual(linea, actual);
  const lista = useRef<HTMLOListElement>(null);
  useBarraAlDeslizar(lista, mandatos.length > 0);
  const mas = useHayMas(lista, mandatos.length > 0);
  useEffect(() => { if (fecha) onFecha?.(fecha); }, [fecha, onFecha]);
  if (!mandatos.length) return null;
  return (
    <nav ref={linea} className="linea-tiempo" aria-label="Línea de tiempo por gobiernos">
        <div className="linea-tiempo__carril">
        {mas.antes && <button type="button" className="linea-tiempo__flecha linea-tiempo__flecha--antes" aria-label="Ver gobiernos más recientes" onClick={() => mas.mover(-1)}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 6-6 6 6 6" /></svg></button>}
        {mas.despues && <button type="button" className="linea-tiempo__flecha linea-tiempo__flecha--despues" aria-label="Ver gobiernos anteriores" onClick={() => mas.mover(1)}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg></button>}
        <ol ref={lista} className={`linea-tiempo__gobiernos${mas.antes ? " linea-tiempo__gobiernos--antes" : ""}${mas.despues ? " linea-tiempo__gobiernos--despues" : ""}`}>
          {agrupar(mandatos, (m) => m.gobierno.id).map(({ clave, items }) => {
            const g = items[0]!.gobierno;
            return (
              <li key={clave} style={{ "--partido": g.color, flexGrow: items.length, flexBasis: `${items.length * 9}rem` } as CSSProperties}>
                <p className="linea-tiempo__nombre">
                  {anteriores(g) ? "Dictadura y Transición" : g.presidente.split(" ").at(-1)}
                  {!anteriores(g) && <small>{g.partido}</small>}
                </p>
                <ol className="linea-tiempo__mandatos">
                  {items.map((m) => (
                    <li key={m.id}>
                      <button
                        aria-current={m.id === actual ? "true" : undefined}
                        style={{ "--lleno": `${Math.min(1, Math.max(0, lleno - mandatos.indexOf(m))) * 100}%` } as CSSProperties}
                        onClick={() => { globo.ocultar(); onSaltar(m.id === mandatos[0]!.id ? "" : m.id); }}
                        aria-label={`${dicho(m)}. ${descripcion(m, hoy)}`}
                        {...globo.disparadores(descripcion(m, hoy))}
                      >
                        {huecos(m, hoy).map((h) => <i key={h.desde} className="linea-tiempo__hueco" style={{ left: `${h.izquierda * 100}%`, width: `${h.ancho * 100}%` }} aria-hidden="true" />)}
                        <span>{anios(m)}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </li>
            );
          })}
        </ol>
        </div>
        <Globo {...globo.estado} />
      </nav>
  );
}
