import { useMemo } from "react";
import { useDataset } from "../../../../../shared/data/useDataset.ts";
import { gobiernoDe } from "../../../../../shared/gobiernos.ts";
import { fechaConDia, fechaLarga } from "../../../../../shared/services/format.ts";
import { intensidad } from "../../../services/intensidad.ts";
import { semanaDe } from "../../../services/periodo.ts";
import { FilaNorma } from "./FilaNorma/FilaNorma.tsx";
import "./DiaVista.css";

interface Props {
  fecha: string;
  hoy: string;
  cuentas: Map<string, number>;
  onElegir: (fecha: string) => void;
}

export function DiaVista({ fecha, hoy, cuentas, onElegir }: Props) {
  const { normas } = useDataset();
  const enVigor = useMemo(() => normas.filter((n) => n.vigencia === fecha), [normas, fecha]);
  const gobierno = gobiernoDe(fecha);
  return (
    <div className="dia-vista">
      <div className="dia-vista__semana">
        {semanaDe(fecha).map((d, i) => (
          <button key={d} aria-pressed={d === fecha} aria-current={d === hoy ? "date" : undefined} aria-label={fechaLarga(d)} onClick={() => onElegir(d)}>
            <span className="dia-vista__letra">{"LMXJVSD"[i]}</span>
            <span className={`dia-vista__casilla tono-${intensidad(cuentas.get(d) ?? 0)}`}>
              <strong>{Number(d.slice(8))}</strong>
              <span className="dia-vista__total">{cuentas.get(d) ?? ""}</span>
            </span>
          </button>
        ))}
      </div>
      <p><strong>{fechaConDia(fecha)}</strong></p>
      <p className="muted">{gobierno.partido === "—" ? gobierno.presidente : `Gobierno de ${gobierno.presidente} (${gobierno.partido})`}</p>
      {enVigor.length > 0 && (
        <details>
          <summary>Ese día {enVigor.length === 1 ? "empezó a aplicarse 1 norma" : `empezaron a aplicarse ${enVigor.length} normas`}</summary>
          <ul>{enVigor.map((n) => <FilaNorma key={n.id} norma={n} />)}</ul>
        </details>
      )}
    </div>
  );
}
