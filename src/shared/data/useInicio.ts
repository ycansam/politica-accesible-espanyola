import { useEffect, useState } from "react";
import type { Asunto } from "../services/asuntos.ts";
import { resumenDeInicio, type Inicio } from "../services/inicio.ts";
import type { Meta, Norma } from "../types.ts";
import { getJson } from "./getJson.ts";

export type EstadoInicio = { status: "loading" } | { status: "error" } | { status: "ready"; data: Inicio };

/** Si los datos son de antes de que existiera el resumen, se saca de los completos. */
const calcular = async (): Promise<Inicio> => {
  const [normas, asuntos, meta] = await Promise.all([getJson<Norma[]>("normas.json"), getJson<Asunto[]>("asuntos.json"), getJson<Meta>("meta.json")]);
  return resumenDeInicio(normas.length, asuntos, meta.actualizado);
};

export function useInicio(haceFalta: boolean): EstadoInicio {
  const [state, setState] = useState<EstadoInicio>({ status: "loading" });
  useEffect(() => {
    if (!haceFalta) return;
    getJson<Inicio>("inicio.json").catch(calcular)
      .then((data) => setState({ status: "ready", data }))
      .catch(() => setState({ status: "error" }));
  }, [haceFalta]);
  return state;
}
