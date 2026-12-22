import { useExplicacion } from "./useExplicacion.ts";
import { TITULOS } from "./perfiles.ts";
import { Icono } from "../../../Icono/Icono.tsx";
import "./ComoMeAfecta.css";

export function ComoMeAfecta({ id }: { id: string }) {
  const explicacion = useExplicacion(id);
  if (!explicacion) return null;
  // Mejor reconocerlo que repetir el nombre como si fuera una explicación.
  if (!explicacion.que) {
    return <p className="muted">No tenemos el texto de esta propuesta y su nombre no dice qué quería cambiar.</p>;
  }
  return (
    <section className="afecta">
      {explicacion.soloTitulo && <p className="afecta__origen"><Icono nombre="info" size={16} />Deducido solo del título: no hemos leído el texto</p>}
      <h3 className="afecta__titulo">{explicacion.soloTitulo || explicacion.propuesta ? "Qué proponía" : "Qué significa"}</h3>
      <p>{explicacion.que}</p>
      {explicacion.afecta.length > 0 && (
        <>
          <h3 className="afecta__titulo">{explicacion.propuesta ? "A quién habría afectado" : "Cómo te afecta"}</h3>
          <dl className="afecta__lista">
            {explicacion.afecta.map((a) => (
              <div key={a.perfil}><dt>{TITULOS[a.perfil]}</dt><dd>{a.texto}</dd></div>
            ))}
          </dl>
        </>
      )}
      <p className="afecta__aviso muted">
        Texto generado con inteligencia artificial a partir {explicacion.soloTitulo ? "solo del nombre oficial" : explicacion.propuesta ? "del comienzo de la propuesta publicada por el Congreso" : "del comienzo del texto del BOE"}. Puede contener errores: vale el texto oficial.
      </p>
    </section>
  );
}
