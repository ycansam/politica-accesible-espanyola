import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import type { GrupoVoto, Votacion } from "../../src/shared/types.ts";
import { requiredMajority } from "../congreso/tallyVote.ts";

type Fila = Record<string, string | number | null>;

const texto = (v: Fila[string] | undefined) => String(v ?? "");
const numero = (v: Fila[string] | undefined) => Number(v ?? 0);

function grupoDe(f: Fila): GrupoVoto {
  const [si, no, abstencion, noVota] = [f.si, f.no, f.abstencion, f.no_vota].map(numero) as [number, number, number, number];
  const grupo = f.grupo === "?" ? "" : texto(f.grupo);
  return { grupo, escanos: si + no + abstencion + noVota, si, no, abstencion, noVota };
}

function votacionDe(f: Fila, grupos: GrupoVoto[]): Votacion {
  const totales = { si: numero(f.a_favor), no: numero(f.en_contra), abstencion: numero(f.abstenciones), noVota: numero(f.no_votan) };
  const expediente = [f.texto_expediente, f.titulo_subgrupo, f.texto_subgrupo].map(texto).filter(Boolean).join(" · ");
  const asentimiento = f.asentimiento === 1;
  const mayoriaExigida = requiredMajority(`${texto(f.seccion)} ${expediente}`);
  return {
    id: `${texto(f.fecha)}-s${numero(f.sesion)}-v${numero(f.numero)}`,
    fecha: texto(f.fecha), sesion: numero(f.sesion), numero: numero(f.numero),
    titulo: texto(f.seccion), expediente, asentimiento, mayoriaExigida, totales,
    aprobada: asentimiento || (mayoriaExigida ? totales.si >= mayoriaExigida : totales.si > totales.no),
    grupos: grupos.sort((a, b) => b.escanos - a.escanos),
    normaId: null,
  };
}

/**
 * Votaciones de las bases de datos del proyecto «escrutinio» (MIT, github.com/migueltubia/escrutinio),
 * para los años que no están en data/congreso. Se leen sin escribir en ellas.
 */
export async function readEscrutinio(dir: string): Promise<Votacion[]> {
  const files = (await readdir(dir).catch(() => [] as string[])).filter((f) => f.endsWith(".sqlite"));
  return files.flatMap((file) => {
    const db = new DatabaseSync(join(dir, file), { readOnly: true });
    try {
      const grupos = Map.groupBy(db.prepare("select * from voto_grupo").all() as Fila[], (f) => numero(f.votacion_id));
      return (db.prepare("select * from votacion").all() as Fila[])
        .map((f) => votacionDe(f, (grupos.get(numero(f.id)) ?? []).map(grupoDe)));
    } finally {
      db.close();
    }
  });
}

/** Une las dos procedencias; ante la misma votación manda la oficial. */
export function completar(oficiales: Votacion[], externas: Votacion[]): Votacion[] {
  const porId = new Map([...externas, ...oficiales].map((v) => [v.id, v]));
  return [...porId.values()].sort((a, b) => b.fecha.localeCompare(a.fecha) || b.numero - a.numero);
}
