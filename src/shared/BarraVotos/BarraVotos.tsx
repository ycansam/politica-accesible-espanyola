import type { Bando } from "../services/posturas.ts";
import "./BarraVotos.css";

const ORDEN: Bando[] = ["apoya", "abstiene", "ausente", "rechaza"];

interface Props {
  totales: Record<Bando, number>;
  tamano: "pequena" | "grande";
  mayoria?: number | null;
}

/** Barra apilada decorativa: los números van siempre en texto al lado. */
export function BarraVotos({ totales, tamano, mayoria }: Props) {
  const suma = ORDEN.reduce((n, b) => n + totales[b], 0);
  return (
    <span className={`barra-votos barra-votos--${tamano}`} aria-hidden="true">
      <span className="barra-votos__pista">
        {ORDEN.map((b) => <span key={b} className={`barra-votos__tramo barra-votos__tramo--${b}`} style={{ flexGrow: totales[b] }} />)}
      </span>
      {mayoria && suma > 0 ? <span className="barra-votos__mayoria" style={{ left: `${Math.min(100, (mayoria / suma) * 100)}%` }} /> : null}
    </span>
  );
}
