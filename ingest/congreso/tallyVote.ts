import { MAYORIA_ABSOLUTA } from "../../src/shared/constants.ts";
import type { GrupoVoto, Recuento, Sentido, Votacion } from "../../src/shared/types.ts";

export interface CongresoVote {
  informacion: { sesion: number; numeroVotacion: number; fecha: string; titulo?: string; textoExpediente?: string; tituloSubGrupo?: string; textoSubGrupo?: string };
  totales: { asentimiento?: string; afavor?: number; enContra?: number; abstenciones?: number; noVotan?: number };
  votaciones?: { diputado?: string; grupo?: string; voto?: string }[];
}

const SENTIDOS: Record<string, Sentido> = { "Sí": "si", "No": "no", "Abstención": "abstencion", "No vota": "noVota" };

/** "7/9/2026" → "2026-09-07" */
function isoFromSpanish(date: string): string {
  const [d = "", m = "", y = ""] = date.split("/");
  return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
}

function tallyGroups(votes: NonNullable<CongresoVote["votaciones"]>): GrupoVoto[] {
  const groups = new Map<string, GrupoVoto>();
  for (const { grupo = "Sin grupo", voto = "" } of votes) {
    const g = groups.get(grupo) ?? { grupo, escanos: 0, si: 0, no: 0, abstencion: 0, noVota: 0 };
    g.escanos++;
    g[SENTIDOS[voto] ?? "noVota"]++;
    groups.set(grupo, g);
  }
  return [...groups.values()].sort((a, b) => b.escanos - a.escanos);
}

/** Heurística: la votación de conjunto de una ley orgánica exige 176 síes (art. 81.2 CE). */
export function requiredMajority(text: string): number | null {
  return /conjunto/i.test(text) && /org[aá]nica/i.test(text) ? MAYORIA_ABSOLUTA : null;
}

export function tallyVote(raw: CongresoVote): Votacion {
  const { informacion: info, totales: t } = raw;
  const totales: Recuento = { si: t.afavor ?? 0, no: t.enContra ?? 0, abstencion: t.abstenciones ?? 0, noVota: t.noVotan ?? 0 };
  const expediente = [info.textoExpediente, info.tituloSubGrupo, info.textoSubGrupo].filter(Boolean).join(" · ");
  const fecha = isoFromSpanish(info.fecha);
  const asentimiento = /^s[ií]/i.test(t.asentimiento ?? "");
  const mayoriaExigida = requiredMajority(`${info.titulo} ${expediente}`);
  const aprobada = asentimiento || (mayoriaExigida ? totales.si >= mayoriaExigida : totales.si > totales.no);
  return {
    id: `${fecha}-s${info.sesion}-v${info.numeroVotacion}`,
    fecha, sesion: info.sesion, numero: info.numeroVotacion,
    titulo: info.titulo ?? "", expediente, asentimiento, aprobada, mayoriaExigida, totales,
    grupos: tallyGroups(raw.votaciones ?? []),
    normaId: null,
  };
}
