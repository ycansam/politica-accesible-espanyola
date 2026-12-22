# Estado

## Objetivo
Web para quien no sigue la política: información clara y directa, sin cuentas. No copiar otras apps.

## Hecho
- «En el Congreso»: cada ley o decreto con un veredicto; reglas en `src/shared/services/asuntos.ts`.
- Al pulsar una ley: ventana con hemiciclo por partidos o por voto (`src/shared/VotoDetalle/`).
- «Leyes aprobadas» (BOE) por tema, tipo y gobierno; calendario.
- Temas por palabras del título (`temas.ts`), orientativos.
- No se muestran peticiones al Gobierno (proposiciones no de ley, mociones) ni tratados.
- Colores neutros (tinta y papel): ningún color de la web puede parecerse al de un partido; los de partido solo se usan en sus datos.
- Portada con buscador y «¿Cómo me afecta?»; solo descarga `inicio.json`. El resto de datos, al entrar en una sección.
- Los filtros van en la dirección (`valores.ts` de cada pantalla); buscar un texto mira en todos los resultados y gobiernos.
- Aviso arriba si los datos tienen más de cinco días (`antiguedad.ts`).
- Móvil: se maneja con el pulgar derecho; secciones y «Menú» en `BarraMovil`, «Filtros» flotando encima y los botones de la ficha abajo.

## Pendiente
- Modo oscuro.
- Terminar la descarga desde 2011 y revisar los veredictos de legislaturas antiguas.
- Programar la actualización diaria.
- Fichas de diputados.
- Dividir `public/data/votaciones.json` por años.
- Enlazar con su norma las votaciones de leyes ordinarias y orgánicas.
- Añadir nombre, color y orden de los grupos de legislaturas anteriores (`grupos.ts`, `hemiciclo.ts`).
- Los títulos sencillos (`src/shared/services/titulos.json`, clave → título) están escritos a mano solo para las leyes de oct. 2025 a sep. 2026; las demás muestran el oficial recortado.
