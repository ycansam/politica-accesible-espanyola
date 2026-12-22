import { Enlace } from "../../../shared/navegacion/Enlace.tsx";
import { Icono } from "../../../shared/Icono/Icono.tsx";
import type { Inicio } from "../../../shared/services/inicio.ts";
import { Buscador } from "./Buscador/Buscador.tsx";
import { SoyDe } from "./ComoMeAfecta/SoyDe.tsx";
import { HemicicloPortada } from "./Hemiciclo/HemicicloPortada.tsx";
import { QuePuedesVer } from "./QuePuedesVer/QuePuedesVer.tsx";
import { Proyecto } from "./Proyecto/Proyecto.tsx";
import { Resumen } from "./Resumen/Resumen.tsx";
import "./InicioScreen.css";

const CAMINOS = [
  { ruta: "congreso", icono: "votos", titulo: "Votaciones", texto: "Quién apoyó cada ley" },
  { ruta: "leyes", icono: "documento", titulo: "Leyes aprobadas", texto: "Lo publicado en el BOE" },
  { ruta: "calendario", icono: "calendario", titulo: "Calendario", texto: "Qué pasó cada día" },
  { ruta: "gobiernos", icono: "gobierno", titulo: "Gobiernos", texto: "Quién apoyó y quién frenó a cada Gobierno" },
  { ruta: "glosario", icono: "libro", titulo: "Glosario", texto: "Las palabras, en sencillo" },
] as const;

export function InicioScreen({ datos }: { datos: Inicio }) {
  return (
    <section className="inicio">
      <header className="inicio__portada">
        <HemicicloPortada />
        <h1 className="inicio__titulo">Las leyes de España, en claro</h1>
        <p className="inicio__texto">Qué se aprueba, quién lo vota y cómo te afecta.</p>
        <Buscador />
        <p className="inicio__aviso">Títulos y resúmenes generados con inteligencia artificial. Los datos válidos son los oficiales.</p>
      </header>
      <SoyDe />
      <div className="inicio__novedades">
        <Resumen titulo="Lo último aprobado" asuntos={datos.ultimas} />
        <Resumen titulo="Pendiente de decidir" asuntos={datos.pendientes} />
      </div>
      <section className="inicio__explorar" aria-labelledby="inicio-explorar">
        <h2 id="inicio-explorar">¿Qué quieres consultar?</h2>
        <p>Elige una sección para empezar.</p>
        <ul className="inicio__caminos">
        {CAMINOS.map((c) => (
          <li key={c.ruta}>
            <Enlace className="inicio__camino" ruta={c.ruta}>
              <span className="inicio__icono"><Icono nombre={c.icono} size={28} /></span>
              <strong>{c.titulo}</strong>
              <span>{c.texto}</span>
              <span className="inicio__ir" aria-hidden="true">Entrar →</span>
            </Enlace>
          </li>
        ))}
        </ul>
      </section>
      <Proyecto datos={datos} />
      <QuePuedesVer />
    </section>
  );
}
