import { AsuntoDialogo } from "../../shared/AsuntoCard/AsuntoDialogo/AsuntoDialogo.tsx";
import { buscarAsunto } from "../../shared/services/codigos.ts";
import { useDataset } from "../../shared/data/useDataset.ts";
import { cerrarFicha } from "../../shared/navegacion/navegacion.ts";
import { NormaDialogo } from "../../shared/NormaCard/NormaDialogo/NormaDialogo.tsx";
import type { Ficha } from "../../shared/services/enlaces.ts";

/** La ficha que dice la dirección; al cerrarla se queda la pantalla que hay detrás. */
export function FichaEnlazada({ ficha, pantalla }: { ficha: Ficha; pantalla: string }) {
  const { asuntos, normas } = useDataset();
  const cerrar = () => cerrarFicha(pantalla === "inicio" ? "" : pantalla);
  if (ficha.tipo === "ley") {
    const asunto = buscarAsunto(asuntos, ficha.id);
    return asunto ? <AsuntoDialogo asunto={asunto} onClose={cerrar} /> : <p role="status">No encontramos la ficha de ese enlace.</p>;
  }
  const norma = normas.find((n) => n.id === ficha.id);
  return norma ? <NormaDialogo norma={norma} onClose={cerrar} /> : <p role="status">No encontramos la ficha de ese enlace.</p>;
}
