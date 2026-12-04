import type { Asunto, Estado } from "../../src/shared/services/asuntos.ts";
import type { Iniciativa } from "../escrutinio/readIniciativas.ts";
import { nucleo } from "./enlazarBoe.ts";

/** Inicio de cada legislatura (constitución de las Cortes). */
const INICIOS: [number, string][] = [[15, "2023-08-17"], [14, "2019-12-03"], [13, "2019-05-21"], [12, "2016-07-19"], [11, "2016-01-13"], [10, "2011-12-13"]];
export const legislaturaDe = (fecha: string) => INICIOS.find(([, desde]) => fecha >= desde)?.[0];

const SIN_VOTO = " No hay información suficiente sobre quién la apoyó en la votación final.";
const ACTUAL = 15;
/** En una legislatura ya terminada, lo que consta «en trámite» tampoco llegó a aprobarse. */
const sinAprobar = (resultado: string, legislatura: number) =>
  ["caducada", "retirada", "subsumida", "rechazada", "inadmitida"].includes(resultado) || (resultado === "en_tramite" && legislatura < ACTUAL);

const SIN_APROBAR = { estado: "caducada" as const, explicacion: "No llegó a aprobarse, según el registro oficial del Congreso." };
const RESULTADOS: Record<string, { estado: Estado; explicacion: string }> = {
  aprobada: { estado: "adelante", explicacion: "Aprobada, según el registro oficial del Congreso." + SIN_VOTO },
  rechazada: { estado: "fracaso", explicacion: "Rechazada, según el registro oficial del Congreso." + SIN_VOTO },
  inadmitida: { estado: "fracaso", explicacion: "No se admitió a trámite." + SIN_VOTO },
  retirada: { estado: "caducada", explicacion: "Quien la presentó la retiró antes de terminar." },
  subsumida: { estado: "caducada", explicacion: "Se unió a otra propuesta sobre lo mismo, así que no siguió por separado." },
  caducada: { estado: "caducada", explicacion: "Se quedó sin aprobar cuando terminó la legislatura, según el registro oficial del Congreso." },
};

/** Quita lo que acompaña al nombre en las votaciones: quién la pidió y de qué expediente viene. */
const soloNombre = (t: string) => t.replace(/\s+/g, " ")
  .replace(/\([^)]*corresponde[^)]*\)?/gi, "")
  // La lista de autores puede llevar varias comas: acaba donde empieza el asunto.
  .replace(/^(Proposición de Ley),? (del|de los|de las|de la) (Grupos?|Parlamento|Asamblea|Junta|Cortes|Sr\.)[\s\S]*?(, ?|(?<=Diputados),? )(?=(Orgánica|sobre|de |del |para|por |relativa))/i, "$1 ")
  .replace(/(,? a petici[oó]n|,? (y )?por (el|los) Grupos? Parlamentarios?)[\s\S]*$/i, "")
  .trim();

export const palabras = (t: string) => new Set(nucleo(soloNombre(t)).split(" ").filter((p) => p.length > 3 || /\d/.test(p)));

/** Igual nombre, o casi (80 % de palabras comunes y los mismos números). */
export function parecido(a: Set<string>, b: Set<string>): number {
  const comunes = [...a].filter((p) => b.has(p)).length;
  const numeros = (s: Set<string>) => [...s].filter((p) => /\d/.test(p)).sort().join();
  return numeros(a) === numeros(b) ? comunes / (a.size + b.size - comunes) : 0;
}

/** Cierra las leyes que seguían abiertas con el resultado registrado; ante la duda, no toca nada. */
export function aplicarResultados(asuntos: Asunto[], iniciativas: Iniciativa[]): Asunto[] {
  const porLegislatura = Map.groupBy(iniciativas.map((i) => ({ ...i, palabras: palabras(i.titulo) })), (i) => i.legislatura);
  return asuntos.map((a) => {
    // Aprobada solo en el Congreso: falta el Senado, y el registro puede decir que allí se quedó.
    const soloCongreso = a.estado === "adelante" && /Puede faltar el Senado/.test(a.explicacion);
    if (a.clase !== "Ley" || (a.estado !== "caducada" && a.estado !== "debate" && !soloCongreso)) return a;
    const propias = palabras(a.oficial);
    const legislatura = legislaturaDe(a.fecha) ?? 0;
    const notas = (porLegislatura.get(legislatura) ?? []).map((i) => ({ i, nota: parecido(propias, i.palabras) }));
    const mejor = Math.max(0, ...notas.map((n) => n.nota));
    if (mejor < 0.8) return a;
    const resultados = new Set(notas.filter((n) => n.nota === mejor).map((n) => n.i.resultado));
    // Varias con el mismo nombre: solo se concluye algo si coinciden, o si ninguna llegó a votarse.
    const unico = resultados.size === 1 ? RESULTADOS[[...resultados][0]!] : undefined;
    const cierre = unico ? unico
      : [...resultados].every((r) => sinAprobar(r, legislatura)) ? SIN_APROBAR : undefined;
    if (!cierre) return a;
    if (soloCongreso) {
      return cierre.estado === "caducada"
        ? { ...a, estado: "caducada", explicacion: "La aprobó el Congreso, pero no terminó en el Senado: no llegó a ser ley, según el registro oficial." }
        : a;
    }
    return { ...a, ...cierre, reparto: cierre.estado === "caducada" ? a.reparto : null };
  });
}
