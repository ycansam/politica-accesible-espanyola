import { mesTitulo } from "../../../../../shared/services/format.ts";
import { intensidad } from "../../../services/intensidad.ts";
import { monthCells } from "../../../services/calendar.ts";
import "./AnioVista.css";

interface Props {
  anio: string;
  cuentas: Map<string, number>;
  hoy: string;
  onMes: (mes: string) => void;
}

export function AnioVista({ anio, cuentas, hoy, onMes }: Props) {
  return (
    <div className="mini-anio">
      {Array.from({ length: 12 }, (_, i) => `${anio}-${String(i + 1).padStart(2, "0")}`).map((mes) => {
        const nombre = mesTitulo(mes).split(" ")[0]!;
        const n = cuentas.get(mes) ?? 0;
        return (
          <button key={mes} className="mini-mes" onClick={() => onMes(mes)} aria-label={`${nombre} de ${anio}: ${n} aprobadas`}>
            <span className="mini-mes__titulo"><strong>{nombre}</strong>{n > 0 && <span className="mini-mes__total">{n}</span>}</span>
            <span className="mini-mes__dias" aria-hidden="true">
              {monthCells(mes).map((d, i) => (
                <span key={d ?? i} className={`tono-${intensidad((d && cuentas.get(d)) || 0)}${d === hoy ? " mini-mes__hoy" : ""}`}>{d && Number(d.slice(8))}</span>
              ))}
            </span>
          </button>
        );
      })}
    </div>
  );
}
