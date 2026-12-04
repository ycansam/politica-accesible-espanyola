import "./Esqueleto.css";

export function Esqueleto({ n }: { n: number }) {
  return (
    <div className="esqueleto" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <div key={i} className="esqueleto__tarjeta"><span /><span /><span /></div>
      ))}
    </div>
  );
}
