import { useEffect, useState } from "react";

export interface Explicacion {
  que: string;
  afecta: { perfil: string; texto: string }[];
  /** No hay texto publicado: sale solo del nombre oficial. */
  soloTitulo?: boolean;
  /** Sale del texto de una propuesta que no llegó al BOE. */
  propuesta?: boolean;
}

export type Explicaciones = Record<string, Explicacion>;

/** Se descargan una sola vez, cuando algo las pide; null mientras llegan. */
export function useExplicaciones(): Explicaciones | null {
  const [todas, setTodas] = useState<Explicaciones | null>(null);
  useEffect(() => {
    let vigente = true;
    import("./explicaciones.json").then((m) => {
      if (vigente) setTodas(m.default as Explicaciones);
    }).catch(() => {}); // sin explicaciones, la web sigue sirviendo
    return () => { vigente = false; };
  }, []);
  return todas;
}

export const useExplicacion = (id: string): Explicacion | null => useExplicaciones()?.[id] ?? null;
