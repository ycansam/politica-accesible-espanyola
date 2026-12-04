import { useCallback, useState } from "react";
import { inicioAnterior, type Ventana } from "./ventana.ts";

/**
 * Muestra un tramo de la lista que crece hacia abajo y hacia arriba; al cambiar `resetKey` (filtros) vuelve a empezar,
 * pero con tantos elementos como había: si la página encogiera, el navegador movería el scroll.
 * `saltar` mueve el tramo sin quitar nada: lo anterior se recupera subiendo.
 */
export function useInfiniteList<T>(items: T[], resetKey: string, size: number, grupo: (item: T) => string) {
  const [state, setState] = useState({ key: resetKey, inicio: 0, fin: size, salto: 0 });
  const reiniciado = (s: typeof state) => ({ key: resetKey, inicio: 0, fin: Math.max(size, s.fin - s.inicio), salto: 0 });
  const vigente = state.key === resetKey ? state : reiniciado(state);

  const cambiar = useCallback((cambio: (v: Ventana) => Ventana, salta = false) => {
    setState((s) => {
      const base = s.key === resetKey ? s : reiniciado(s);
      return { ...base, ...cambio(base), salto: base.salto + (salta ? 1 : 0) };
    });
  }, [resetKey, size]);

  const more = useCallback(() => cambiar((v) => ({ inicio: v.inicio, fin: v.fin + size })), [cambiar, size]);
  const previous = () => cambiar((v) => ({ inicio: inicioAnterior(items, v.inicio, size, grupo), fin: v.fin }));
  const jumpTo = (indice: number) => cambiar(() => ({ inicio: indice, fin: indice + size }), true);

  return {
    visible: items.slice(vigente.inicio, vigente.fin),
    hasMore: vigente.fin < items.length,
    hasPrevious: vigente.inicio > 0,
    salto: vigente.salto,
    more, previous, jumpTo,
  };
}
