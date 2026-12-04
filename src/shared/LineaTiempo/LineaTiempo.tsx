import { useEffect, useRef, type CSSProperties } from "react";
import { mandatoDe, type Gobierno, type Mandato } from "../gobiernos.ts";
import { agrupar } from "../services/agrupar.ts";
import { avance } from "./avance.ts";
import { Globo } from "./Globo/Globo.tsx";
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
  anteriores(m.gobierno) ? "Antes de 1976" : `${m.hasta?.slice(0, 4) ?? "Hoy"} – ${m.desde.slice(0, 4)}`;

export function LineaTiempo({ mandatos, onSaltar, onFecha }: Props) {
  const linea = useRef<HTMLElement>(null);
  const fecha = useFechaVisible(linea);
  const globo = useGlobo(linea);
  const hoy = new Date().toISOString().slice(0, 10);
  const lleno = useSuave((fecha ? avance(fecha, mandatos, hoy) : 0) * mandatos.length);
  const actual = fecha ? mandatoDe(fecha).id : mandatos[0]?.id;
  useVerActual(linea, actual);
  useEffect(() => { if (fecha) onFecha?.(fecha); }, [fecha, onFecha]);
  if (!mandatos.length) return null;
  return (
    <nav ref={linea} className="linea-tiempo" aria-label="Línea de tiempo por gobiernos">
        <ol className="linea-tiempo__gobiernos">
          {agrupar(mandatos, (m) => m.gobierno.id).map(({ clave, items }) => {
            const g = items[0]!.gobierno;
            return (
              <li key={clave} style={{ "--partido": g.color, flexGrow: items.length, flexBasis: `${items.length * 6.5}rem` } as CSSProperties}>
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
                        aria-label={`${anios(m)}. ${m.motivo}`}
                        {...globo.disparadores(m.motivo)}
                      >
                        <span>{anios(m)}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </li>
            );
          })}
        </ol>
        <Globo {...globo.estado} />
      </nav>
  );
}
