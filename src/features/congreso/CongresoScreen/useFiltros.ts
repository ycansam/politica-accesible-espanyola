import { useState } from "react";
import { OPCIONES } from "../../../shared/AsuntoCard/AsuntoDialogo/ComoMeAfecta/perfiles.ts";
import { consultaActual } from "../../../shared/navegacion/navegacion.ts";
import { useFiltrosEnDireccion } from "../../../shared/navegacion/useFiltrosEnDireccion.ts";
import type { Sentido } from "./FiltroPartido/partidos.ts";
import type { Filtro } from "./filtro.ts";
import { cambiar, escribirValores, estadoDePartida, leerValores, TODOS, VACIOS, type Valores } from "./valores.ts";

const NOMBRES: Record<Filtro, string> = { decididas: "Aprobadas + fracasadas", adelante: "Solo aprobadas", fracaso: "Solo fracasadas", caducada: "Sin terminar", debate: "Sin decidir", todas: "Todas" };

/** Los filtros elegidos, que también están en la dirección (`gobierno` es el que se está viendo). */
/** `inicial` sirve para llegar por un enlace a una ley que los filtros de partida no enseñan. */
export function useFiltros(gobierno: string, inicial: Partial<Valores> | null) {
  const [valores, setValores] = useState(() => ({ ...leerValores(new URLSearchParams(consultaActual())), ...inicial }));
  useFiltrosEnDireccion(escribirValores(valores), (p) => setValores(leerValores(p)));
  const poner = (cambio: Partial<Valores>) => setValores((v) => cambiar(v, cambio, gobierno));
  const { estado, tema, clase, texto, partido, sentido, perfiles, desglose } = valores;
  const partida = estadoDePartida(texto);
  const activos = [
    estado !== partida && { texto: NOMBRES[estado], quitar: () => poner({ estado: partida }) },
    texto && { texto: `Búsqueda: «${texto}»`, quitar: () => poner({ texto: "" }) },
    tema && { texto: `Tema: ${tema}`, quitar: () => poner({ tema: "" }) },
    clase !== "todo" && { texto: clase === "Ley" ? "Solo leyes" : "Solo decretos urgentes", quitar: () => poner({ clase: "todo" }) },
    partido && { texto: `${partido}${sentido === "favor" ? ": a favor" : sentido === "contra" ? ": en contra" : ""}`, quitar: () => poner({ partido: "" }) },
    desglose && { texto: "Con voto por partido", quitar: () => poner({ desglose: false }) },
  ].filter((x) => !!x).concat(OPCIONES.filter((o) => perfiles.includes(o.id)).map((o) => ({ texto: o.opcion, quitar: () => poner({ perfiles: perfiles.filter((x) => x !== o.id) }) })));
  return {
    ...valores, activos, resumenEstado: NOMBRES[estado], estadoTocado: estado !== partida,
    setEstado: (v: Filtro) => poner({ estado: v }),
    setTema: (v: string) => poner({ tema: v }),
    setClase: (v: string) => poner({ clase: v }),
    setTexto: (v: string) => poner({ texto: v }),
    setPartido: (v: string) => poner({ partido: v }),
    setSentido: (v: Sentido) => poner({ sentido: v }),
    setPerfiles: (v: string[]) => poner({ perfiles: v }),
    setDesglose: (v: boolean) => poner({ desglose: v }),
    /** Mantiene lo buscado, pero en cualquier resultado y gobierno. */
    ampliar: () => poner({ estado: "todas", fijado: TODOS }),
    quitarFiltros: () => setValores(VACIOS),
  };
}
