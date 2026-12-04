import { AsuntoCard } from "../../../../shared/AsuntoCard/AsuntoCard.tsx";
import { ListaAgrupada } from "../../../../shared/ListaAgrupada/ListaAgrupada.tsx";
import type { Asunto } from "../../../../shared/services/asuntos.ts";
import { fechaLarga, mesTitulo } from "../../../../shared/services/format.ts";
import { Pendientes } from "./Pendientes/Pendientes.tsx";
import { useAprobadas } from "./useAprobadas.ts";
import "./Aprobadas.css";

interface Props {
  aprobadas: Asunto[];
  pendientes: Asunto[];
  periodo: string;
}

export function Aprobadas({ aprobadas, pendientes, periodo }: Props) {
  const s = useAprobadas(aprobadas, periodo);
  const esperando = pendientes.filter((a) => a.fecha.startsWith(periodo));
  const nombre = periodo.length === 10 ? `el ${fechaLarga(periodo)}` : periodo.length === 7 ? `en ${mesTitulo(periodo).toLowerCase()}` : `en ${periodo}`;
  return (
    <div className="aprobadas">
      {esperando.length > 0 && <Pendientes asuntos={esperando} cuando={nombre} />}
      <h2 aria-live="polite">Aprobadas {nombre}: {s.total}</h2>
      <ListaAgrupada grupos={s.grupos} id={(a) => a.id} fecha={(a) => a.fecha} render={(a) => <AsuntoCard asunto={a} />} pager={s.pager}
        fin="No hay más en estas fechas." vacio={<p className="muted">No se aprobó nada en estas fechas.</p>} />
    </div>
  );
}
