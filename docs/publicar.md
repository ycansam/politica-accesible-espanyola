# Publicar

## Dos repositorios
| Repositorio | Qué contiene |
|---|---|
| `ycansam/politica-accesible-espanyola` | **Código fuente** (esta carpeta, remoto `origin`) |
| `politicaaae/politicaaae.github.io` | **Solo la build** (`dist/`). Se sirve en https://politicaaae.github.io/ |

`politicaaae` es una organización gratuita de GitHub (no es GitHub Enterprise), creada para tener esa dirección.

## Reglas
- Nunca subir código fuente al repositorio de la build, ni la build al del código.
- **No republicar tras cada cambio:** publicar únicamente cuando el usuario lo diga; que lo pidiera antes no vale para la siguiente vez.
- Subir código (`git push`) no publica la web.
- GitHub Pages está desactivado en el repositorio del código, y también su workflow `publicar.yml`: no reactivarlos.
- Commits con el autor `ycansam <ycansam@users.noreply.github.com>`.

## Pasos
1. `npm run update` y `npm test`.
2. Compilar para la raíz: `npm run build` sin `BASE_PATH`.
3. Clonar el repositorio de la build en una carpeta temporal, fuera del proyecto.
4. Sustituir su contenido (menos `.git`) por el de `dist/` y añadir un fichero vacío `.nojekyll`.
5. Commit y push a `main`. GitHub Pages sirve la raíz de esa rama.
6. Comprobar https://politicaaae.github.io/ y una ruta interior, como `/gobiernos`.

## Qué genera la compilación
- `build/paginas.ts`: una página por sección, por votación y por ley (los reales decretos no tienen), con su título para buscadores y redes, más `sitemap.xml` y `404.html`. Necesita `public/data/`; sin datos avisa y solo crea las secciones.
- `build/seguridad.ts`: la política de seguridad (CSP). Si la web tiene que cargar algo de fuera, hay que añadirlo ahí.
- `public/compartir.png`: la imagen que sale al compartir un enlace.

## Pendiente
La web **no se actualiza sola**. Para automatizarlo, el repositorio del código debe publicar en el de la build con una clave de despliegue.
