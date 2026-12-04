import { useEffect, useRef, useState } from "react";

/** Persigue `objetivo` con suavidad: un solo número, así la línea se rellena tramo a tramo, como una pieza. */
export function useSuave(objetivo: number): number {
  const [valor, setValor] = useState(objetivo);
  const actual = useRef(objetivo);
  useEffect(() => {
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cuadro = 0;
    let antes = performance.now();
    const paso = (ahora: number) => {
      const falta = objetivo - actual.current;
      const llegado = quieto || Math.abs(falta) < 0.003;
      actual.current = llegado ? objetivo : actual.current + falta * (1 - Math.exp(-(ahora - antes) / 140));
      antes = ahora;
      setValor(actual.current);
      if (!llegado) cuadro = requestAnimationFrame(paso);
    };
    cuadro = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(cuadro);
  }, [objetivo]);
  return valor;
}
