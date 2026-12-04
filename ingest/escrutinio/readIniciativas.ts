import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";

export interface Iniciativa {
  legislatura: number;
  titulo: string;
  /** aprobada, rechazada, caducada, retirada, subsumida, inadmitida, en_tramite… */
  resultado: string;
  expediente?: string;
  presentada?: string | null;
  /** Datos de la tramitación tal como vienen (JSON). */
  extra?: string | null;
}

/** Resultado oficial de los proyectos y proposiciones de ley (expedientes 12x). */
export async function readIniciativas(dir: string): Promise<Iniciativa[]> {
  const files = (await readdir(dir).catch(() => [] as string[])).filter((f) => f.endsWith(".sqlite"));
  return files.flatMap((file) => {
    const db = new DatabaseSync(join(dir, file), { readOnly: true });
    try {
      const filas = db.prepare("select legislatura, titulo, resultado_final, expediente, fecha_presentacion, extra_json from iniciativa where prefijo like '12%' and resultado_final is not null").all();
      return filas.map((f) => ({
        legislatura: Number(f.legislatura), titulo: String(f.titulo), resultado: String(f.resultado_final),
        expediente: String(f.expediente), presentada: f.fecha_presentacion ? String(f.fecha_presentacion) : null, extra: f.extra_json ? String(f.extra_json) : null,
      }));
    } finally {
      db.close();
    }
  });
}
