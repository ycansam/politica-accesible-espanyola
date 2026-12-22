import { OPCIONES } from "../../../shared/AsuntoCard/AsuntoDialogo/ComoMeAfecta/perfiles.ts";
import { GOBIERNOS } from "../../../shared/gobiernos.ts";
import { TEMAS } from "../../../shared/services/temas.ts";
import type { Sentido } from "./FiltroPartido/partidos.ts";
import type { Filtro } from "./filtro.ts";

export interface Valores {
  estado: Filtro;
  tema: string;
  clase: string;
  texto: string;
  partido: string;
  sentido: Sentido;
  perfiles: string[];
  /** Solo las que dicen qué votó cada partido. */
  desglose: boolean;
  /** A qué gobierno se aplican los filtros; `TODOS`, a cualquiera; vacío, sin filtros. */
  fijado: string;
}

export const TODOS = "todos";
export const VACIOS: Valores = { estado: "decididas", tema: "", clase: "todo", texto: "", partido: "", sentido: "todo", perfiles: [], desglose: false, fijado: "" };

/** Al buscar un texto se mira en todos los resultados: quien busca una ley no sabe si llegó a decidirse. */
export const estadoDePartida = (texto: string): Filtro => (texto.trim() ? "todas" : "decididas");

export const hayFiltros = (v: Valores): boolean =>
  v.estado !== "decididas" || !!v.tema || v.clase !== "todo" || !!v.texto || !!v.partido || v.perfiles.length > 0 || v.desglose;

/** Aplica un cambio. `viendo` es el gobierno que hay en pantalla: los filtros se quedan en él, salvo al buscar un texto. */
export function cambiar(v: Valores, cambio: Partial<Valores>, viendo: string): Valores {
  const nuevos = { ...v, ...cambio };
  if (cambio.texto !== undefined && cambio.estado === undefined && v.estado === estadoDePartida(v.texto)) nuevos.estado = estadoDePartida(nuevos.texto);
  if (!nuevos.partido) nuevos.sentido = "todo";
  if (!hayFiltros(nuevos)) return { ...nuevos, fijado: "" };
  const empiezaBusqueda = !v.texto.trim() && !!nuevos.texto.trim();
  return { ...nuevos, fijado: cambio.fijado ?? (empiezaBusqueda ? TODOS : v.fijado || viendo) };
}

const ESTADOS: readonly string[] = ["decididas", "adelante", "fracaso", "caducada", "debate", "todas"];
const CLASES: Record<string, string> = { leyes: "Ley", decretos: "Decreto urgente" };
const SENTIDOS: readonly string[] = ["favor", "contra"];

/** De la dirección a los filtros; lo que no se reconoce se ignora. */
export function leerValores(p: URLSearchParams): Valores {
  const de = (nombre: string, valido: (x: string) => boolean) => { const x = p.get(nombre) ?? ""; return valido(x) ? x : ""; };
  const texto = (p.get("q") ?? "").slice(0, 200);
  const partido = (p.get("partido") ?? "").slice(0, 80);
  const v: Valores = {
    texto, partido,
    estado: (de("resultado", (x) => ESTADOS.includes(x)) || estadoDePartida(texto)) as Filtro,
    tema: de("tema", (x) => TEMAS.includes(x)),
    clase: CLASES[de("tipo", (x) => Object.hasOwn(CLASES, x))] ?? "todo",
    sentido: ((partido && de("voto", (x) => SENTIDOS.includes(x))) || "todo") as Sentido,
    perfiles: OPCIONES.filter((o) => (p.get("soy") ?? "").split(",").includes(o.id)).map((o) => o.id),
    desglose: p.get("desglose") === "si",
    fijado: "",
  };
  return hayFiltros(v) ? { ...v, fijado: de("gobierno", (x) => GOBIERNOS.some((g) => g.id === x)) || TODOS } : v;
}

/** De los filtros a la dirección: solo lo que se aparta de lo normal. */
export function escribirValores(v: Valores): string {
  const p = new URLSearchParams();
  const pon = (nombre: string, valor: string | undefined | false) => { if (valor) p.set(nombre, valor); };
  pon("q", v.texto);
  pon("resultado", v.estado !== estadoDePartida(v.texto) && v.estado);
  pon("tema", v.tema);
  pon("tipo", Object.keys(CLASES).find((k) => CLASES[k] === v.clase));
  pon("partido", v.partido);
  pon("voto", v.sentido !== "todo" && v.sentido);
  pon("soy", v.perfiles.join(","));
  pon("desglose", v.desglose && "si");
  pon("gobierno", v.fijado !== TODOS && v.fijado);
  return p.toString();
}
