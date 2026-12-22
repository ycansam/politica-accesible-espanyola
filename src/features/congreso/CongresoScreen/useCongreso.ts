import { useEffect, useMemo, useState } from "react";
import { afectaA, explicacionDe } from "../../../shared/AsuntoCard/AsuntoDialogo/ComoMeAfecta/perfiles.ts";
import { useExplicaciones } from "../../../shared/AsuntoCard/AsuntoDialogo/ComoMeAfecta/useExplicacion.ts";
import { useDataset } from "../../../shared/data/useDataset.ts";
import { desdeMandato, gobiernoDe, mandatoDe, mandatosCon, GOBIERNOS, MANDATOS } from "../../../shared/gobiernos.ts";
import { useInfiniteList } from "../../../shared/InfiniteScroll/useInfiniteList.ts";
import { idDelEnlace } from "../../../shared/navegacion/fichaEnlazada.ts";
import { buscarAsunto } from "../../../shared/services/codigos.ts";
import { agrupar, contar } from "../../../shared/services/agrupar.ts";
import type { Asunto, Estado } from "../../../shared/services/asuntos.ts";
import { mesTitulo, plano } from "../../../shared/services/format.ts";
import { partidosDe, votoDePartido } from "./FiltroPartido/partidos.ts";
import { coincide } from "./filtro.ts";
import { tieneDesglose } from "./filtro.ts";
import { TODOS } from "./valores.ts";
import { useFiltros } from "./useFiltros.ts";

// Un mes en el que cambió el gobierno se separa en dos, para no mezclarlos en la misma fila.
const mes = (a: Asunto) => `${a.fecha.slice(0, 7)}|${mandatoDe(a.fecha).id}`;
const gobiernoDeAsunto = (a: Asunto) => gobiernoDe(a.fecha).id;

export function useCongreso() {
  const { asuntos, meta } = useDataset();
  const [fechaVista, setFechaVista] = useState("");
  const [enlazada] = useState(() => buscarAsunto(asuntos, idDelEnlace("ley")));
  const f = useFiltros(gobiernoDe(fechaVista || asuntos[0]?.fecha || meta.actualizado).id,
    enlazada && !coincide("decididas", enlazada.estado) ? { estado: "todas", fijado: gobiernoDeAsunto(enlazada) } : null);
  const { estado, tema, clase, partido, sentido, perfiles, desglose, fijado } = f;
  const ambito = fijado === TODOS ? "" : fijado;
  const explicaciones = useExplicaciones();
  const busqueda = plano(f.texto);
  // Con algún filtro puesto (salvo una búsqueda), todo se refiere al gobierno que se estaba viendo al ponerlo.
  const gobierno = GOBIERNOS.find((g) => g.id === fijado) ?? gobiernoDe(fechaVista || asuntos[0]?.fecha || meta.actualizado);
  const base = useMemo(() => asuntos.filter((a) =>
    (!tema || a.tema === tema) && (!perfiles.length || afectaA(explicacionDe(explicaciones, a.id), perfiles, `${a.titulo} ${a.oficial}`)) && votoDePartido(a, partido, sentido) && (!desglose || tieneDesglose(a)) && (clase === "todo" || a.clase === clase) && plano(`${a.titulo} ${a.oficial}`).includes(busqueda)),
    [asuntos, tema, clase, busqueda, partido, sentido, perfiles, desglose, explicaciones]);
  const filtrados = useMemo(() => base.filter((a) => coincide(estado, a.estado) && (!ambito || gobiernoDeAsunto(a) === ambito)), [base, estado, ambito]);
  const pager = useInfiniteList(filtrados, `${estado}|${tema}|${clase}|${busqueda}|${partido}|${sentido}|${perfiles.join()}|${desglose}|${fijado}`, 30, mes);
  const totales = contar(filtrados, mes);
  const cuentas = contar(fijado === TODOS ? base : base.filter((a) => gobiernoDeAsunto(a) === gobierno.id), (a) => a.estado);
  const partidos = useMemo(() => partidosDe(fijado === TODOS ? asuntos : asuntos.filter((a) => gobiernoDeAsunto(a) === gobierno.id)), [asuntos, gobierno.id, fijado]);
  // La línea enseña todos los gobiernos aunque la lista esté filtrada, para poder cambiar.
  const mandatos = useMemo(() => mandatosCon(asuntos.filter((a) => coincide("decididas", a.estado)).map((a) => a.fecha)), [asuntos]);

  useEffect(() => {
    const indice = enlazada ? filtrados.indexOf(enlazada) : -1;
    if (indice >= 0) pager.jumpTo(indice);
  }, []);

  const indiceDe = (id: string) => (id ? Math.max(0, filtrados.findIndex((a) => desdeMandato(a.fecha, id))) : 0);
  const [destino, setDestino] = useState<string | null>(null);
  // Tras reiniciar los filtros al cambiar de gobierno, se salta cuando la lista completa ya está puesta.
  useEffect(() => {
    if (destino === null || fijado) return;
    pager.jumpTo(indiceDe(destino));
    setDestino(null);
  }, [destino, fijado, filtrados]);
  const saltar = (id: string) => {
    const mandato = MANDATOS.find((m) => m.id === id) ?? mandatos[0];
    if (!ambito || mandato?.gobierno.id === ambito) return pager.jumpTo(indiceDe(id));
    f.quitarFiltros();
    setFechaVista(mandato!.desde);
    setDestino(id);
  };

  return {
    ...f, partidos, gobierno, setFechaVista, pager, mandatos, saltar,
    total: filtrados.length,
    /** Cuántas hay si se mira en todos los resultados y gobiernos. */
    fuera: base.length - filtrados.length,
    enTodos: fijado === TODOS,
    cuenta: (e: Estado) => cuentas.get(e) ?? 0,
    primera: meta.primeraVotacion,
    grupos: agrupar(pager.visible, mes).map((g) => ({ ...g, titulo: mesTitulo(g.clave.slice(0, 7)), total: totales.get(g.clave) ?? 0 })),
  };
}
