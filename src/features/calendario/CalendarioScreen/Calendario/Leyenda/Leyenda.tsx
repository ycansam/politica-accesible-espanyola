import "./Leyenda.css";

const MARCAS = [["tono-1", "1 ley"], ["tono-2", "2 o 3"], ["tono-3", "4 a 6"], ["tono-4", "7 o más"], ["leyenda__marca--hoy", "Hoy"]];

export function Leyenda() {
  return (
    <ul className="leyenda" aria-label="Qué significan los colores">
      {MARCAS.map(([clase, texto]) => <li key={clase}><span className={`leyenda__marca ${clase}`} aria-hidden="true" />{texto}</li>)}
    </ul>
  );
}
