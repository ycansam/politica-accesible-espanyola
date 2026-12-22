# PoliticAAAE

Web no oficial: normas estatales del BOE por gobierno y por día, y votaciones del Congreso.

## Comandos
- `npm run update`: descarga el BOE (legislación consolidada y sumarios diarios, guardados en `data/boe-sumarios.json`), lee `data/congreso/` y genera `public/data/`.
- `npm run download`: baja con Chrome las votaciones que falten a `data/congreso/`.
- `npm run dev`: web local. `npm run build`: compila a `dist/`. `npm test`: pruebas del importador.

## Mapa
| Ruta | Qué hay |
|---|---|
| `ingest/` | Importador Node (`boe/`, `congreso/`) |
| `build/` | Al compilar: una página por ley, mapa del sitio y política de seguridad |
| `src/app/` | Pantallas y navegación por direcciones (`/congreso/…`) |
| `src/features/` | `congreso`, `leyes`, `calendario`, `gobiernos`, `glosario` |
| `src/shared/` | Tipos, gobiernos, carga de datos, tarjetas, diálogos, scroll infinito |
| `docs/` | Índice en `docs/README.md` |

## Publicación
Dos repositorios: **este guarda el código fuente**; la **build** se publica en la organización de GitHub `politicaaae` (repositorio `politicaaae.github.io`), que sirve https://politicaaae.github.io/. Pasos y reglas en [docs/publicar.md](docs/publicar.md).
