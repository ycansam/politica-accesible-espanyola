import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { ponerPagina, recortar, sitemap } from "./pagina.ts";

const plantilla = readFileSync(join(import.meta.dirname, "..", "index.html"), "utf8");

test("cada página lleva su título, su descripción y su dirección, con los símbolos protegidos", () => {
  const html = ponerPagina(plantilla, { ruta: "leyes/BOE-A-2024-1", titulo: 'Ley de "A" & <B> $1', descripcion: "Qué cambia." });
  assert.ok(html.includes("<title>Ley de &quot;A&quot; &amp; &lt;B&gt; $1 · PoliticAAAE</title>"));
  assert.ok(html.includes('<link rel="canonical" href="https://politicaaae.github.io/leyes/BOE-A-2024-1" />'));
  assert.ok(html.includes("<p>Qué cambia.</p>"));
  assert.equal(html.match(/og:title/g)?.length, 1);
});

test("si la plantilla cambia, la compilación avisa", () => {
  assert.throws(() => ponerPagina("<html></html>", { ruta: "", titulo: "x", descripcion: "x" }));
});

test("recortar no parte palabras", () => {
  assert.equal(recortar("una ley muy larga", 12), "una ley muy…");
  assert.equal(recortar("corta", 12), "corta");
});

test("el mapa del sitio lleva direcciones completas", () => {
  assert.match(sitemap([{ ruta: "congreso/", fecha: "2026-12-22" }]), /<loc>https:\/\/politicaaae\.github\.io\/congreso\/<\/loc><lastmod>2026-12-22</);
});
