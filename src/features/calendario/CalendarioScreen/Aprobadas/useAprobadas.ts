import { useMemo } from "react";
import { useInfiniteList } from "../../../../shared/InfiniteScroll/useInfiniteList.ts";
import type { Asunto } from "../../../../shared/services/asuntos.ts";
import { fechaConDia, mesTitulo } from "../../../../shared/services/format.ts";

/** Lo aprobado en un periodo: un año se separa por meses; un mes o un día, por días. */
export function useAprobadas(aprobadas: Asunto[], periodo: string) {
  const porMeses = periodo.length === 4;
  const lista = useMemo(() => aprobadas.filter((a) => a.fecha.startsWith(periodo)), [aprobadas, periodo]);
  const clave = (a: Asunto) => a.fecha.slice(0, porMeses ? 7 : 10);
  const pager = useInfiniteList(lista, periodo, 30, clave);
  const totales = useMemo(() => Map.groupBy(lista, (a) => a.fecha.slice(0, porMeses ? 7 : 10)), [lista, porMeses]);
  const grupos = [...Map.groupBy(pager.visible, clave)].map(([k, items]) => ({
    clave: k, items, titulo: porMeses ? mesTitulo(k) : fechaConDia(k), total: totales.get(k)!.length,
  }));
  return { pager, grupos, total: lista.length };
}
