const FILAS = 7;
const TONOS = ["var(--brand)", "#7b7363", "#c3b9a5"];

/** Escaños sin partido: los tonos se reparten a partes iguales y no significan nada. */
const ESCANOS = Array.from({ length: FILAS }, (_, f) => {
  const radio = 44 + f * 9;
  const n = Math.round(radio / 2.7);
  return Array.from({ length: n }, (_, i) => {
    const angulo = Math.PI - (Math.PI * i) / (n - 1);
    return { x: +(radio * Math.cos(angulo)).toFixed(1), y: +(-radio * Math.sin(angulo)).toFixed(1), tono: TONOS[(i * 7 + f * 5) % 3]! };
  });
}).flat();

/** Dibujo de la portada; no da ningún dato. */
export function HemicicloPortada() {
  return (
    <svg className="inicio__hemiciclo" viewBox="-104 -104 208 110" aria-hidden="true">
      {ESCANOS.map((e, i) => <circle key={i} cx={e.x} cy={e.y} r="2.9" fill={e.tono} />)}
    </svg>
  );
}
