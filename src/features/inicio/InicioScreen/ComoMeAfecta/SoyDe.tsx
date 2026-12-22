import { OPCIONES } from "../../../../shared/AsuntoCard/AsuntoDialogo/ComoMeAfecta/perfiles.ts";
import { Enlace } from "../../../../shared/navegacion/Enlace.tsx";

/** Cada situación abre las votaciones filtradas por ella. */
export function SoyDe() {
  return (
    <section className="inicio__soy" aria-labelledby="inicio-soy">
      <h2 id="inicio-soy">¿Cómo me afecta?</h2>
      <p>Elige tu situación y verás las leyes que pueden tocarte.</p>
      <ul>
        {OPCIONES.map((o) => <li key={o.id}><Enlace ruta={`congreso?soy=${o.id}`}>{o.opcion}</Enlace></li>)}
      </ul>
    </section>
  );
}
