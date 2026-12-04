import { Fragment, useLayoutEffect, useRef, type ReactNode } from "react";
import { PreviousSentinel } from "../InfiniteScroll/PreviousSentinel.tsx";
import { InfiniteSentinel } from "../InfiniteScroll/InfiniteSentinel.tsx";
import "./ListaAgrupada.css";

export interface GrupoLista<T> {
  clave: string;
  titulo: string;
  total: number;
  items: T[];
}

interface Props<T> {
  grupos: GrupoLista<T>[];
  render: (item: T) => ReactNode;
  id: (item: T) => string;
  /** Fecha de cada elemento, para la línea de tiempo. */
  fecha: (item: T) => string;
  pager: { hasMore: boolean; more: () => void; visible: unknown[]; hasPrevious: boolean; previous: () => void; salto: number };
  vacio: ReactNode;
  fin: string;
  cabecera?: (clave: string, anterior: string | null) => ReactNode;
}

export function ListaAgrupada<T>({ grupos, render, id, fecha, pager, vacio, fin, cabecera }: Props<T>) {
  const lista = useRef<HTMLDivElement>(null);
  // Tras un salto desde la línea de tiempo, el principio del tramo queda justo debajo de ella.
  // Se mide la línea ya fija: si queda hueco, asoma lo anterior y la línea marcaría el tramo equivocado.
  useLayoutEffect(() => {
    // El primer tramo, no la lista entera: encima de él puede haber un botón para ver lo más reciente.
    const el = lista.current?.querySelector<HTMLElement>("section");
    if (!pager.salto || !el) return;
    const linea = document.querySelector<HTMLElement>(".linea-tiempo");
    if (linea) el.style.scrollMarginTop = `${parseFloat(getComputedStyle(linea).top) + linea.offsetHeight + 8}px`;
    el.scrollIntoView({ behavior: "instant" });
  }, [pager.salto]);
  // Aun sin resultados conserva su alto, para que el scroll no salte.
  if (!grupos.length) return <div className="lista-agrupada">{vacio}</div>;
  return (
    <div className="lista-agrupada" ref={lista}>
      <PreviousSentinel hasPrevious={pager.hasPrevious} previous={pager.previous} shown={pager.visible.length} />
      {grupos.map((g, i) => (
        <Fragment key={g.clave}>
          {cabecera?.(g.clave, grupos[i - 1]?.clave ?? null)}
          <section>
            <h2 className="lista-agrupada__titulo">{g.titulo} · {g.total.toLocaleString("es-ES")}</h2>
            <ul className="lista-agrupada__rejilla">{g.items.map((item) => <li key={id(item)} data-fecha={fecha(item)}>{render(item)}</li>)}</ul>
          </section>
        </Fragment>
      ))}
      <InfiniteSentinel hasMore={pager.hasMore} more={pager.more} shown={pager.visible.length} />
      {!pager.hasMore && <p className="lista-agrupada__fin muted">{fin}</p>}
    </div>
  );
}
