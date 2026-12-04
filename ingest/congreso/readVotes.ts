import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { strFromU8, unzipSync } from "fflate";
import type { Votacion } from "../../src/shared/types.ts";
import { unpackDay, type DayFile } from "./dayFile.ts";
import { tallyVote, type CongresoVote } from "./tallyVote.ts";

async function jsonTexts(path: string): Promise<string[]> {
  if (/\.json$/i.test(path)) return [await readFile(path, "utf8")];
  if (!/\.zip$/i.test(path)) return [];
  const entries = unzipSync(await readFile(path), { filter: (f) => /\.json$/i.test(f.name) });
  return Object.values(entries).map((bytes) => strFromU8(bytes));
}

/** Admite resúmenes diarios y también JSON o ZIP oficiales sueltos. */
function parse(text: string): CongresoVote[] {
  const data = JSON.parse(text.replace(/^﻿/, "")) as CongresoVote | DayFile;
  return "diputados" in data ? unpackDay(data) : [data];
}

/** Lee todos los ficheros de la carpeta (con subcarpetas). */
export async function readVotes(dir: string): Promise<Votacion[]> {
  const files = await readdir(dir, { recursive: true }).catch(() => [] as string[]);
  const byId = new Map<string, Votacion>();
  for (const file of files) {
    try {
      for (const text of await jsonTexts(join(dir, file))) {
        for (const raw of parse(text)) {
          const vote = tallyVote(raw);
          byId.set(vote.id, vote);
        }
      }
    } catch (error) {
      console.warn(`Se ignora ${file}: ${(error as Error).message}`);
    }
  }
  return [...byId.values()].sort((a, b) => b.fecha.localeCompare(a.fecha) || b.numero - a.numero);
}
