import { useState } from "react";
import { OPCIONES } from "../../../shared/AsuntoCard/AsuntoDialogo/ComoMeAfecta/perfiles.ts";
import type { Sentido } from "./FiltroPartido/partidos.ts";
import type { Filtro } from "./filtro.ts";

const NOMBRES: Record<Filtro, string> = { decididas: "Aprobadas + fracasadas", adelante: "Solo aprobadas", fracaso: "Solo fracasadas", caducada: "Sin terminar", debate: "Sin decidir", todas: "Todas" };
const VACIOS = { estado: "decididas" as Filtro, tema: "", clase: "todo", texto: "", partido: "", sentido: "todo" as Sentido, perfiles: [] as string[] };

/** Los filtros elegidos y a qué gobierno se aplican (`gobierno` es el que se está viendo). */
/** `inicial` sirve para llegar por un enlace a una ley que los filtros de partida no enseñan. */
export function useFiltros(gobierno: string, inicial: { estado: Filtro; fijado: string } | null) {
  const [valores, setValores] = useState({ ...VACIOS, fijado: "", ...inicial });
  const poner = (cambio: Partial<typeof VACIOS>) => setValores((v) => {
    const nuevos = { ...v, ...cambio };
    const alguno = (Object.keys(VACIOS) as (keyof typeof VACIOS)[]).some((k) => (k === "perfiles" ? nuevos.perfiles.length > 0 : nuevos[k] !== VACIOS[k]));
    return { ...nuevos, fijado: alguno ? v.fijado || gobierno : "" };
  });
  const { estado, tema, clase, texto, partido, sentido, perfiles } = valores;
  const activos = [
    estado !== "decididas" && { texto: NOMBRES[estado], quitar: () => poner({ estado: "decididas" }) },
    texto && { texto: `Búsqueda: «${texto}»`, quitar: () => poner({ texto: "" }) },
    tema && { texto: `Tema: ${tema}`, quitar: () => poner({ tema: "" }) },
    clase !== "todo" && { texto: clase === "Ley" ? "Solo leyes" : "Solo decretos urgentes", quitar: () => poner({ clase: "todo" }) },
    partido && { texto: `${partido}${sentido === "favor" ? ": a favor" : sentido === "contra" ? ": en contra" : ""}`, quitar: () => poner({ partido: "", sentido: "todo" }) },
  ].filter((x) => !!x).concat(OPCIONES.filter((o) => perfiles.includes(o.id)).map((o) => ({ texto: o.opcion, quitar: () => poner({ perfiles: perfiles.filter((x) => x !== o.id) }) })));
  return {
    ...valores, activos, resumenEstado: NOMBRES[estado],
    setEstado: (v: Filtro) => poner({ estado: v }),
    setTema: (v: string) => poner({ tema: v }),
    setClase: (v: string) => poner({ clase: v }),
    setTexto: (v: string) => poner({ texto: v }),
    setPartido: (v: string) => poner({ partido: v }),
    setSentido: (v: Sentido) => poner({ sentido: v }),
    setPerfiles: (v: string[]) => poner({ perfiles: v }),
    quitarFiltros: () => setValores({ ...VACIOS, fijado: "" }),
  };
}
