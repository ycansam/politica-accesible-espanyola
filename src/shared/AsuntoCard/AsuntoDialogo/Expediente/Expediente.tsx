import { Icono } from "../../../Icono/Icono.tsx";
import { fechaLarga } from "../../../services/format.ts";
import { useFicha } from "./useFicha.ts";
import "./Expediente.css";

const enlace = (url: string, texto: string) => (
  <a href={url} target="_blank" rel="noreferrer">{texto} <Icono nombre="externo" size={14} /></a>
);

export function Expediente({ id }: { id: string }) {
  const ficha = useFicha(id);
  if (ficha === undefined) return <p className="muted">Cargando su recorrido…</p>;
  if (!ficha) return <p className="muted">No hemos podido identificar su expediente oficial, así que no podemos mostrar su recorrido ni sus documentos.</p>;
  const [primero, ...resto] = ficha.documentos;
  return (
    <section className="expediente">
      <h3>Recorrido de la ley</h3>
      <p>
        {ficha.presentada && <>Se presentó el <strong>{fechaLarga(ficha.presentada)}</strong>. </>}
        {ficha.comision && <>La estudió la {ficha.comision}. </>}
        <span className="muted">Expediente {ficha.expediente}</span>
      </p>
      {ficha.pasos.length > 0 && (
        <ol className="expediente__pasos">
          {ficha.pasos.map((p, i) => (
            <li key={i}>
              <strong>{p.fase}</strong>
              <span className="muted">{p.donde && `${p.donde} · `}{fechaLarga(p.desde)}{p.hasta && ` a ${fechaLarga(p.hasta)}`}</span>
            </li>
          ))}
        </ol>
      )}
      {!primero && <p className="muted">De esta legislatura no tenemos los pasos ni los documentos, solo su expediente.</p>}
      {primero && (
        <>
          <h3>Documentos oficiales (PDF)</h3>
          <p>{enlace(primero.url, "El texto tal como se presentó")}</p>
          {resto.length > 0 && (
            <details>
              <summary>Ver las otras {resto.length} publicaciones oficiales</summary>
              <ul>{resto.map((d, i) => <li key={d.url}>{enlace(d.url, `Publicación ${i + 2} · ${d.camara}`)}</li>)}</ul>
            </details>
          )}
        </>
      )}
    </section>
  );
}
