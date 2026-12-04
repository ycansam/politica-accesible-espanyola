# Fuentes de datos

## BOE (automático)
- API `https://www.boe.es/datosabiertos/api/legislacion-consolidada?offset=N&limit=-1` (máximo 10.000 por petición).
- Se filtra ámbito estatal y rangos: Constitución, Ley Orgánica, Ley, RDL, RD Legislativo, Real Decreto.
- Solo incluye normas consolidadas: faltan muchos reales decretos (nombramientos, etc.). El diario completo está en `/datosabiertos/api/boe/sumario/AAAAMMDD`.

## Congreso (`data/congreso/`)
- Origen: `https://www.congreso.es/es/opendata/votaciones`, legislaturas X a XV.
- `curl` recibe 403; un navegador normal carga la página. `robots.txt` no veta `/opendata`.
- Reutilización permitida: sin alterar el contenido, citando fuente y fecha de actualización.
- La página lleva los días con votación en la variable `diasVotaciones`; parámetros `targetLegislatura=XV&targetDate=DD/MM/AAAA`.
- JSON por votación: `informacion`, `totales`, `votaciones[]` (`asiento`, `diputado`, `grupo`, `voto`).
- Algunos ZIP de sesión solo traen PNG: importar los JSON.
- La web no puede leerlos desde el navegador (petición bloqueada): se descargan.
- Se guarda un resumen por día `Leg<N>/AAAAMMDD.json` (formato en `ingest/congreso/dayFile.ts`), con el voto de cada diputado; los originales no se conservan. `_dias.txt` marca los días ya hechos.

## Reglas calculadas
- Los datos son por grupo parlamentario, no por partido.
- Aprobada: asentimiento, o más síes que noes; conjunto de ley orgánica, 176 síes (heurística sobre el título).
- Enlace votación-norma solo si el expediente cita el número de un RDL o RD Legislativo.
- La consolidada no trae todo: las leyes y decretos con rango de ley que faltan salen de los sumarios diarios desde 1979 (`ingest/boe/completarNormas.ts`, caché `data/boe-sumarios.json`, versionada). Los reales decretos corrientes no se completan.
