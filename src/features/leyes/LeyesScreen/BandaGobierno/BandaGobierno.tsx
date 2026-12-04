import { GOBIERNOS } from "../../../../shared/gobiernos.ts";
import { mesTitulo } from "../../../../shared/services/format.ts";
import "./BandaGobierno.css";

export function BandaGobierno({ id, total }: { id: string; total: number }) {
  const g = GOBIERNOS.find((x) => x.id === id);
  if (!g) return null;
  return (
    <p className="banda-gobierno" style={{ borderColor: g.color }}>
      <strong>{g.partido === "—" ? g.presidente : `Gobierno de ${g.presidente} (${g.partido})`}</strong>
      <span className="muted">
        {g.partido !== "—" && `desde ${mesTitulo(g.desde.slice(0, 7)).toLowerCase()} · `}{total.toLocaleString("es-ES")}
      </span>
    </p>
  );
}
