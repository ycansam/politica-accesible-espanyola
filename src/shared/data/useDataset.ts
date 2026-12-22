import { createContext, useContext, useEffect, useState } from "react";
import { prepararDataset, type Dataset } from "../services/dataset.ts";
import type { Asunto } from "../services/asuntos.ts";
import type { Meta, Norma } from "../types.ts";
import { ponerCodigos } from "../services/codigos.ts";
import { getJson } from "./getJson.ts";

export type DatasetState = { status: "loading" } | { status: "error" } | { status: "ready"; data: Dataset };

/** Los datos completos pesan: solo se piden cuando `hace falta`, y una vez. */
export function useDatasetLoader(haceFalta: boolean): DatasetState {
  const [state, setState] = useState<DatasetState>({ status: "loading" });
  useEffect(() => {
    if (!haceFalta) return;
    Promise.all([getJson<Norma[]>("normas.json"), getJson<Asunto[]>("asuntos.json"), getJson<Meta>("meta.json")])
      .then(([normas, asuntos, meta]) => setState({ status: "ready", data: prepararDataset(normas, ponerCodigos(asuntos), meta) }))
      .catch(() => setState({ status: "error" }));
  }, [haceFalta]);
  return state;
}

export const DatasetContext = createContext<Dataset | null>(null);

export function useDataset(): Dataset {
  const data = useContext(DatasetContext);
  if (!data) throw new Error("Falta DatasetContext");
  return data;
}
