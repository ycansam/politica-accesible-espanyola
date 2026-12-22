import { REPOSITORIO } from "../constants.ts";
import { Contacto } from "../Contacto/Contacto.tsx";
import { Enlace } from "../navegacion/Enlace.tsx";
import "./Pie.css";

export function Pie({ fecha }: { fecha: string | null }) {
  return (
    <footer className="pie">
      <Contacto />
      <p className="pie__aviso">Títulos y resúmenes hechos con inteligencia artificial: pueden tener errores. Valen los datos oficiales.</p>
      <details className="pie__fuentes">
        <summary>Fuentes y actualización</summary>
        <p>{fecha && `Datos actualizados el ${fecha}. `}Salen del BOE, del Congreso y de <a href="https://github.com/migueltubia/escrutinio">escrutinio</a> (licencia MIT). Web independiente y no oficial.</p>
      </details>
      <ul className="pie__enlaces">
        <li><Enlace ruta="legal">Aviso legal y privacidad</Enlace></li>
        <li className="pie__codigo"><a href={REPOSITORIO}>Código en GitHub</a></li>
      </ul>
      <p className="pie__aviso">© 2026 PoliticAAAE. Todos los derechos reservados.</p>
    </footer>
  );
}
