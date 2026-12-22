import "./Reparto.css";

const TONOS = ["ok", "ko", "wait", "otro"];

/** En qué acabó todo lo votado, como una sola barra con su leyenda en grande. */
export function Reparto({ total, partes }: { total: number; partes: { texto: string; valor: number }[] }) {
  const resto = total - partes.reduce((suma, p) => suma + p.valor, 0);
  const todas = resto > 0 ? [...partes, { texto: "Sin decidir", valor: resto }] : partes;
  return (
    <figure className="reparto">
      <figcaption className="reparto__total"><strong>{total.toLocaleString("es-ES")}</strong> leyes y decretos tramitados</figcaption>
      <div className="reparto__barra" aria-hidden="true">
        {todas.map((p, i) => p.valor > 0 && <span key={p.texto} className={`reparto__tramo reparto__tramo--${TONOS[i]}`} style={{ flexGrow: p.valor }} title={`${p.texto}: ${p.valor}`} />)}
      </div>
      <ul className="reparto__leyenda">
        {todas.map((p, i) => (
          <li key={p.texto}>
            <span className={`reparto__punto reparto__tramo--${TONOS[i]}`} aria-hidden="true" />
            <strong>{p.valor.toLocaleString("es-ES")}</strong>
            <span>{p.texto}{total > 0 && ` · ${Math.round((p.valor / total) * 100)} %`}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
