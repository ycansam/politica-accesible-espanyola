import { fechaLarga } from "../../../../../shared/services/format.ts";
import { intensidad } from "../../../services/intensidad.ts";
import { monthCells } from "../../../services/calendar.ts";
import "./MesVista.css";

interface Props {
  month: string;
  cuentas: Map<string, number>;
  hoy: string;
  onElegir: (fecha: string) => void;
}

export function MesVista({ month, cuentas, hoy, onElegir }: Props) {
  return (
    <div className="month">
      {["L", "M", "X", "J", "V", "S", "D"].map((d) => <span key={d} className="month__head">{d}</span>)}
      {monthCells(month).map((date, i) => {
        if (!date) return <span key={`gap-${i}`} />;
        const n = cuentas.get(date) ?? 0;
        return (
          <button key={date} className={`month__day tono-${intensidad(n)}`} aria-current={date === hoy ? "date" : undefined} aria-label={`${fechaLarga(date)}: ${n} aprobadas`} onClick={() => onElegir(date)}>
            <span className="month__numero">{Number(date.slice(8))}</span>
            <span className="month__total">{n > 0 && n}</span>
          </button>
        );
      })}
    </div>
  );
}
