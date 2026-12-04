import { readFile, writeFile } from "node:fs/promises";
import type { Asunto } from "../../src/shared/services/asuntos.ts";
import titulos from "../../src/shared/services/titulos.json" with { type: "json" };
import { temaDe } from "../../src/shared/services/temas.ts";
import oficiales from "./cifrasOficiales.json" with { type: "json" };

/** Lo que el BOE publica de un decreto urgente: el propio decreto o lo que decidió el Congreso sobre él. */
export interface Anuncio {
  id: string;
  publicado: string;
  titulo: string;
}

const DIAS = 150; // hacia atrás desde hoy; lo anterior ya llega con las votaciones del Congreso
const DECRETO = /^Real Decreto-ley (\d+\/\d{4}), de [^,]+,\s*(.+?)\.?$/;
const ACUERDO = /Congreso de los Diputados.*Acuerdo de (convalidación|derogación) del Real Decreto-ley (\d+\/\d{4})/;
const FECHA_RESOLUCION = /^Resolución de (\d{1,2}) de (\p{L}+) de (\d{4})/u;
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

function recoger(nodo: unknown, publicado: string, salida: Anuncio[]): void {
  if (!nodo || typeof nodo !== "object") return;
  const { identificador: id, titulo } = nodo as { identificador?: string; titulo?: string };
  if (id && titulo && (DECRETO.test(titulo) || ACUERDO.test(titulo))) salida.push({ id, publicado, titulo });
  for (const hijo of Object.values(nodo)) recoger(hijo, publicado, salida);
}

/** Lee los sumarios diarios; los días ya leídos se guardan en `cache`. */
export async function leerAnuncios(cache: string, hoy: string): Promise<Anuncio[]> {
  const dias = JSON.parse(await readFile(cache, "utf8").catch(() => "{}")) as Record<string, Anuncio[]>;
  for (let i = DIAS; i >= 0; i--) {
    const fecha = new Date(Date.parse(hoy) - i * 86_400_000).toISOString().slice(0, 10);
    if (dias[fecha] && i > 2) continue; // los últimos días se vuelven a mirar
    const res = await fetch(`https://www.boe.es/datosabiertos/api/boe/sumario/${fecha.replaceAll("-", "")}`, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(60_000) });
    if (!res.ok && res.status !== 404) throw new Error(`BOE respondió ${res.status}`);
    const hallados: Anuncio[] = [];
    if (res.ok) recoger(await res.json(), fecha, hallados);
    dias[fecha] = hallados;
  }
  await writeFile(cache, JSON.stringify(dias));
  return Object.values(dias).flat();
}

function fechaAcuerdo({ titulo, publicado }: Anuncio): string {
  const m = titulo.match(FECHA_RESOLUCION);
  const mes = m ? MESES.indexOf(m[2]!) : -1;
  return m && mes >= 0 ? new Date(Date.UTC(Number(m[3]), mes, Number(m[1]))).toISOString().slice(0, 10) : publicado;
}

const SIN_CIFRAS = " No tenemos el voto de cada partido.";

function asuntoDe(decreto: Anuncio, acuerdo: Anuncio | undefined): Asunto {
  const [, numero, cuerpo] = decreto.titulo.match(DECRETO)!;
  const corto = cuerpo!.replace(/^(por (el|la) que se|para)\s+/i, (m) => (/para/i.test(m) ? "Para " : "Se "));
  const titulo = (titulos as Record<string, string>)[`rdl ${numero}`] ?? corto[0]!.toUpperCase() + corto.slice(1);
  const aprobado = acuerdo?.titulo.match(ACUERDO)![1] === "convalidación";
  const fecha = acuerdo ? fechaAcuerdo(acuerdo) : decreto.publicado;
  const decision = !acuerdo
    ? { estado: "debate" as const, explicacion: "El Gobierno lo aprobó y está en vigor. El Congreso tiene 30 días para confirmarlo y en el BOE aún no consta su decisión." }
    : aprobado
      ? { estado: "adelante" as const, explicacion: "El Congreso confirmó el decreto del Gobierno: sigue en vigor." + SIN_CIFRAS }
      : { estado: "fracaso" as const, explicacion: "El Congreso rechazó el decreto del Gobierno: dejó de aplicarse." + SIN_CIFRAS };
  return {
    cifras: (oficiales as Record<string, Asunto["cifras"]>)[numero!],
    id: titulo, titulo, oficial: decreto.titulo, tema: temaDe(`${titulo} ${corto}`), clase: "Decreto urgente", autor: "La presentó el Gobierno",
    ...decision, fecha, reparto: null, normaId: decreto.id, boeUrl: `https://www.boe.es/diario_boe/txt.php?id=${decreto.id}`,
    decisiva: {
      id: `boe-${acuerdo?.id ?? decreto.id}`, fecha, sesion: 0, numero: 0, titulo: "", expediente: decreto.titulo, asentimiento: false,
      aprobada: aprobado, mayoriaExigida: null, totales: { si: 0, no: 0, abstencion: 0, noVota: 0 }, grupos: [], normaId: decreto.id,
    },
  };
}

/** Añade los decretos de los que el Congreso aún no nos ha dado votación. */
export function completarDecretos(asuntos: Asunto[], anuncios: Anuncio[]): Asunto[] {
  const acuerdos = new Map(anuncios.flatMap((a) => (ACUERDO.test(a.titulo) ? [[a.titulo.match(ACUERDO)![2]!, a] as const] : [])));
  const conocidos = new Set(asuntos.filter((a) => a.clase !== "Ley").map((a) => a.oficial.match(/\d+\/\d{4}/)?.[0]));
  const nuevos = anuncios
    .filter((a) => DECRETO.test(a.titulo) && !conocidos.has(a.titulo.match(DECRETO)![1]))
    .map((a) => asuntoDe(a, acuerdos.get(a.titulo.match(DECRETO)![1]!)));
  return [...asuntos, ...nuevos].sort((a, b) => b.fecha.localeCompare(a.fecha));
}
