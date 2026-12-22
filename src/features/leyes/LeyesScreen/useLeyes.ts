import { useEffect, useMemo, useState } from "react";
import { useDataset } from "../../../shared/data/useDataset.ts";
import { desdeMandato, gobiernoDe, mandatosCon } from "../../../shared/gobiernos.ts";
import { useInfiniteList } from "../../../shared/InfiniteScroll/useInfiniteList.ts";
import { idDelEnlace } from "../../../shared/navegacion/fichaEnlazada.ts";
import { consultaActual } from "../../../shared/navegacion/navegacion.ts";
import { useFiltrosEnDireccion } from "../../../shared/navegacion/useFiltrosEnDireccion.ts";
import { agrupar, contar } from "../../../shared/services/agrupar.ts";
import { mesTitulo, plano } from "../../../shared/services/format.ts";
import { TEMAS, temaDe } from "../../../shared/services/temas.ts";
import type { Norma, Rango } from "../../../shared/types.ts";
import { cambiar, escribirValores, leerValores, tipoDePartida, VACIOS, type Valores } from "./valores.ts";

export const FILTROS: Record<string, { texto: string; frase: string; rangos: Rango[] | null }> = {
  leyes: { texto: "Leyes", frase: "Leyes: las aprueban el Congreso y el Senado.", rangos: ["Ley", "Ley Orgánica", "Constitución"] },
  urgentes: { texto: "Decretos urgentes", frase: "Decretos urgentes: los aprueba el Gobierno y el Congreso debe confirmarlos en 30 días.", rangos: ["Real Decreto-ley"] },
  decretos: { texto: "Otros decretos", frase: "Otros decretos: los aprueba el Gobierno para desarrollar o aplicar leyes.", rangos: ["Real Decreto", "Real Decreto Legislativo"] },
  todo: { texto: "Todo", frase: "Todas las normas estatales recogidas en el BOE.", rangos: null },
};

const clave = (n: Norma) => `${gobiernoDe(n.disposicion).id}|${n.publicacion.slice(0, 7)}`;
const incluye = (filtro: string, n: Norma) => FILTROS[filtro]?.rangos?.includes(n.rango) ?? true;

export function useLeyes() {
  const { normas } = useDataset();
  const [enlazada] = useState(() => normas.find((n) => n.id === idDelEnlace("norma")));
  const [valores, setValores] = useState(() => {
    const v = leerValores(new URLSearchParams(consultaActual()));
    return enlazada && !incluye(v.filtro, enlazada) ? { ...v, filtro: "todo" } : v;
  });
  useFiltrosEnDireccion(escribirValores(valores), (p) => setValores(leerValores(p)));
  const { filtro, texto, tema } = valores;
  const poner = (cambio: Partial<Valores>) => setValores((v) => cambiar(v, cambio));
  const setFiltro = (v: string) => poner({ filtro: v });
  const setTexto = (v: string) => poner({ texto: v });
  const setTema = (v: string) => poner({ tema: v });
  const busqueda = plano(texto);
  const base = useMemo(() => normas.filter((n) =>
    (!tema || temaDe(n.titulo) === tema) &&
    plano(`${n.sencillo ?? ""} ${n.titulo}`).includes(busqueda)), [normas, tema, busqueda]);
  const filtradas = useMemo(() => base.filter((n) => incluye(filtro, n)).sort((a, b) =>
    gobiernoDe(b.disposicion).desde.localeCompare(gobiernoDe(a.disposicion).desde) || b.publicacion.localeCompare(a.publicacion)), [base, filtro]);
  const pager = useInfiniteList(filtradas, `${filtro}|${tema}|${busqueda}`, 30, clave);
  useEffect(() => {
    const indice = enlazada ? filtradas.indexOf(enlazada) : -1;
    if (indice >= 0) pager.jumpTo(indice);
  }, []);
  const totales = contar(filtradas, clave);
  const porGobierno = contar(filtradas, (n) => gobiernoDe(n.disposicion).id);
  const activos = [
    filtro !== tipoDePartida(texto) && { texto: filtro === "todo" ? "Todas las normas" : FILTROS[filtro]!.texto, quitar: () => setFiltro(tipoDePartida(texto)) },
    texto && { texto: `Búsqueda: «${texto}»`, quitar: () => setTexto("") },
    tema && { texto: `Tema: ${tema}`, quitar: () => setTema("") },
  ].filter((f) => !!f);
  return {
    activos, filtro, setFiltro, texto, setTexto, tema, setTema, pager,
    temas: TEMAS,
    mandatos: mandatosCon(filtradas.map((n) => n.disposicion)),
    total: filtradas.length,
    saltar: (id: string) => pager.jumpTo(id ? Math.max(0, filtradas.findIndex((n) => desdeMandato(n.disposicion, id))) : 0),
    totalDe: (id: string) => porGobierno.get(id) ?? 0,
    tipos: Object.entries(FILTROS).map(([id, f]) => ({ id, texto: f.texto, cuenta: base.filter((n) => incluye(id, n)).length })),
    frase: FILTROS[filtro]?.frase,
    grupos: agrupar(pager.visible, clave).map((g) => ({ ...g, titulo: mesTitulo(g.clave.split("|")[1]!), total: totales.get(g.clave) ?? 0 })),
    tipoTocado: filtro !== tipoDePartida(texto),
    restablecer: () => setValores(VACIOS),
    quitarFiltros: () => setValores({ ...VACIOS, filtro: "todo" }),
  };
}
