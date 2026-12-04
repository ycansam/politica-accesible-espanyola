import { useEffect, useState } from "react";
import { getJson } from "../../../data/getJson.ts";
import type { Ficha } from "../../../types.ts";

let fichas: Promise<Record<string, Ficha>> | null = null;

/** Las fichas se piden una sola vez y solo cuando se abre una ley. undefined = cargando. */
export function useFicha(id: string): Ficha | null | undefined {
  const [ficha, setFicha] = useState<Ficha | null | undefined>(undefined);
  useEffect(() => {
    let vigente = true;
    fichas ??= getJson<Record<string, Ficha>>("fichas.json");
    fichas.then(
      (todas) => vigente && setFicha(todas[id] ?? null),
      () => { fichas = null; if (vigente) setFicha(null); },
    );
    return () => { vigente = false; };
  }, [id]);
  return ficha;
}
