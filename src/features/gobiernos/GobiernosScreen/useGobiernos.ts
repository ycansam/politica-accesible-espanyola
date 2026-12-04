import { useState } from "react";
import { afectaA } from "../../../shared/AsuntoCard/AsuntoDialogo/ComoMeAfecta/perfiles.ts";
import { useExplicaciones } from "../../../shared/AsuntoCard/AsuntoDialogo/ComoMeAfecta/useExplicacion.ts";
import { useDataset } from "../../../shared/data/useDataset.ts";
import { gobiernoDe, GOBIERNOS, mandatoDe, MANDATOS } from "../../../shared/gobiernos.ts";
import { anteElGobierno, anteUnPartido, delGobernante, nombreDePartido } from "../services/recuento.ts";
import { aniosDe, etapas, type Etapa } from "../services/legislaturas.ts";
import { resumir, TODOS } from "../services/resumen.ts";

export function useGobiernos() {
  const { asuntos } = useDataset();
  const conDatos = GOBIERNOS.filter((g) => asuntos.some((a) => gobiernoDe(a.fecha).id === g.id)).reverse();
  // Sin "elegidas": todas las legislaturas del gobierno.
  const [{ id, elegidas }, setPeriodo] = useState({ id: conDatos[0]!.id, elegidas: [] as string[] });
  const [perfiles, setPerfiles] = useState<string[]>([]);
  const [elegido, setRival] = useState("");
  const explicaciones = useExplicaciones();
  const gobierno = conDatos.find((g) => g.id === id)!;
  const partido = nombreDePartido(gobierno.partido);
  const enPeriodo = (a: (typeof asuntos)[number]) => gobiernoDe(a.fecha).id === id && (!elegidas.length || elegidas.includes(mandatoDe(a.fecha).id));
  const delPeriodo = asuntos.filter((a) => enPeriodo(a) && (!perfiles.length || afectaA(explicaciones?.[a.id], perfiles)));

  const resumen = resumir(delPeriodo, partido);
  // Los partidos salen de las legislaturas elegidas para que el selector no cambie al filtrar.
  const rivales = anteElGobierno(asuntos.filter(enPeriodo), partido).map((f) => f.nombre).sort((a, b) => a.localeCompare(b));
  const rival = rivales.includes(elegido) ? elegido : TODOS;

  // Al cambiar de gobierno o de legislatura, los filtros vuelven a como estaban al entrar.
  const cambiarPeriodo = (periodo: { id: string; elegidas: string[] }) => {
    setPeriodo(periodo);
    setRival("");
    setPerfiles([]);
  };

  return {
    rival, rivales: [TODOS, ...rivales], setRival,
    gobierno, partido, id, elegidas,
    setId: (nuevo: string) => cambiarPeriodo({ id: nuevo, elegidas: [] }),
    // Cada legislatura se marca y desmarca; sin ninguna marcada se ven todas.
    elegirEtapa: (e: Etapa) => {
      const gobiernoNuevo = e.mandato.gobierno.id;
      const antes = gobiernoNuevo === id ? elegidas : [];
      const nuevas = antes.includes(e.mandato.id) ? antes.filter((x) => x !== e.mandato.id) : [...antes, e.mandato.id];
      cambiarPeriodo({ id: gobiernoNuevo, elegidas: nuevas });
    },
    verTodas: () => cambiarPeriodo({ id, elegidas: [] }),
    etapas: etapas(asuntos),
    periodo: `Gobierno de ${gobierno.presidente} (${gobierno.partido}) · ${elegidas.length ? MANDATOS.filter((m) => elegidas.includes(m.id)).map(aniosDe).join(", ") : "todas sus legislaturas"}`,
    gobiernos: conDatos.map((g) => ({ id: g.id, texto: `${g.presidente.split(" ").at(-1)} (${g.partido})` })),
    perfiles, setPerfiles,
    restablecer: perfiles.length || rival !== TODOS ? () => { setPerfiles([]); setRival(""); } : undefined,
    resumen, delPeriodo,
    deLosDemas: anteUnPartido(delPeriodo, rival),
    alosDemas: delGobernante(delPeriodo, rival),
  };
}
