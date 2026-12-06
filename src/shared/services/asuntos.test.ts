import assert from "node:assert/strict";
import { test } from "node:test";
import type { Votacion } from "../types.ts";
import { construirAsuntos } from "./asuntos.ts";

const voto = (titulo: string, expediente: string, aprobada: boolean, fecha = "2026-01-01") =>
  ({ titulo, expediente, aprobada, fecha, sesion: 1, numero: 1, normaId: null, asentimiento: false, grupos: [] as Votacion["grupos"] }) as Votacion;

test("si gana la enmienda a la totalidad, la ley fracasa", () => {
  const [a] = construirAsuntos([voto("Debates de totalidad de iniciativas legislativas.",
    "Votación de la enmienda a la totalidad de devolución al Proyecto de Ley de vivienda, presentada por el Grupo X.", true)]);
  assert.equal(a!.estado, "fracaso");
  assert.equal(a!.tema, "Vivienda");
});

test("junta los pasos de una ley y manda el último; las enmiendas sueltas no cuentan", () => {
  const lista = construirAsuntos([
    voto("Toma en consideración de Proposiciones de Ley.", "Proposición de Ley del Grupo Parlamentario Socialista, para mejorar la sanidad.", true),
    voto("Enmiendas del Senado.", "Proposición de Ley del Grupo Parlamentario Socialista, para mejorar la sanidad. · Enmienda 1.", false, "2026-03-01"),
    voto("Dictámenes de Comisiones sobre iniciativas legislativas.", "Proyecto de Ley de otra cosa. · Enmienda 2.", false),
  ]);
  assert.equal(lista.length, 1);
  assert.equal(lista[0]!.estado, "adelante");
  assert.equal(lista[0]!.autor, "La presentó el PSOE");
});

test("tramitar un decreto como ley no cambia su veredicto", () => {
  const titulo = "Convalidación o derogación de Reales Decretos-leyes.";
  const [a, ...resto] = construirAsuntos([
    voto(titulo, "Real Decreto-ley 8/2026, de 20 de marzo, de medidas en el alquiler.", false),
    voto(titulo, "Tramitación como Proyecto de Ley del Real Decreto-ley 8/2026, de 20 de marzo.", true),
  ]);
  assert.equal(resto.length, 0);
  assert.equal(a!.estado, "fracaso");
});

test("lo que estaba pendiente al disolverse las Cortes queda sin terminar", () => {
  const titulo = "Toma en consideración de Proposiciones de Ley.";
  const proposicion = "Proposición de Ley del Grupo Parlamentario Socialista, para mejorar la sanidad.";
  assert.equal(construirAsuntos([voto(titulo, proposicion, true, "2026-09-01")])[0]!.estado, "caducada");
  assert.equal(construirAsuntos([voto(titulo, proposicion, true, "2027-03-01")])[0]!.estado, "debate");
});

test("una propuesta que decayó y se vuelve a votar tras unas elecciones son dos asuntos, cada uno en su fecha", () => {
  const titulo = "Toma en consideración de Proposiciones de Ley.";
  const proposicion = "Proposición de Ley del Grupo Parlamentario Socialista, para mejorar la sanidad.";
  const lista = construirAsuntos([voto(titulo, proposicion, true, "2026-09-01"), voto(titulo, proposicion, true, "2027-03-01")]);
  assert.deepEqual(lista.map((x) => [x.fecha, x.estado]), [["2027-03-01", "debate"], ["2026-09-01", "caducada"]]);
  assert.notEqual(lista[0]!.id, lista[1]!.id);
});

test("tras el Senado se enseñan las cifras de la votación final; si no la hay, ninguna", () => {
  const nombre = "Proyecto de Ley de movilidad.";
  const grupos = [{ grupo: "GS", escanos: 1, si: 1, no: 0, abstencion: 0, noVota: 0 }];
  const final = { ...voto("Dictámenes de Comisiones", `Votación del dictamen del ${nombre}`, true, "2025-01-01"), grupos };
  const senado = { ...voto("Enmiendas del Senado.", `${nombre} · Enmienda 1.`, false, "2025-02-01"), grupos };
  assert.equal(construirAsuntos([final, senado])[0]!.reparto, final);
  assert.equal(construirAsuntos([senado])[0]!.reparto, null);
});

test("una avocación aprobada no tumba la ley: solo decide quién la vota", () => {
  const asuntos = construirAsuntos([voto("Debates de totalidad de iniciativas legislativas.",
    "Proyecto de Ley del Cine. · Solicitud de avocación. · Solicitud de avocación por el Pleno de la Cámara.", true)]);
  assert.equal(asuntos.length, 0);
});
