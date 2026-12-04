# Estado

## Objetivo
Web para quien no sigue la política: información clara y directa, sin cuentas. No copiar otras apps.

## Hecho
- «En el Congreso»: cada ley o decreto con un veredicto; reglas en `src/shared/services/asuntos.ts`.
- Al pulsar una ley: ventana con hemiciclo por partidos o por voto (`src/shared/VotoDetalle/`).
- «Leyes aprobadas» (BOE) por tema, tipo y gobierno; calendario.
- Temas por palabras del título (`temas.ts`), orientativos.
- No se muestran peticiones al Gobierno (proposiciones no de ley, mociones) ni tratados.

## Pendiente
- Terminar la descarga desde 2011 y revisar los veredictos de legislaturas antiguas.
- Programar la actualización diaria.
- Fichas de diputados.
- Dividir `public/data/votaciones.json` por años.
- Enlazar con su norma las votaciones de leyes ordinarias y orgánicas.
- Añadir nombre, color y orden de los grupos de legislaturas anteriores (`grupos.ts`, `hemiciclo.ts`).
- Los títulos sencillos (`src/shared/services/titulos.json`, clave → título) están escritos a mano solo para las leyes de oct. 2025 a sep. 2026; las demás muestran el oficial recortado.
