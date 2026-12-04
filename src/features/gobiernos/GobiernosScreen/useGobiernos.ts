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
  // "etapa" vacía: todas las legislaturas del gobierno elegido.
  const [{ id, etapa }, setPeriodo] = useState({ id: conDatos[0]!.id, etapa: "" });
  const [perfiles, setPerfiles] = useState<string[]>([]);
  const [elegido, setRival] = useState("");
  const explicaciones = useExplicaciones();
  const gobierno = conDatos.find((g) => g.id === id)!;
  const partido = nombreDePartido(gobierno.partido);
  const enPeriodo = (a: (typeof asuntos)[number]) => gobiernoDe(a.fecha).id === id && (!etapa || mandatoDe(a.fecha).id === etapa);
  const delPeriodo = asuntos.filter((a) => enPeriodo(a) && (!perfiles.length || afectaA(explicaciones?.[a.id], perfiles)));

  const resumen = resumir(delPeriodo, partido);
  // Los partidos salen de las legislaturas elegidas para que el selector no cambie al filtrar.
  const rivales = anteElGobierno(asuntos.filter(enPeriodo), partido).map((f) => f.nombre).sort((a, b) => a.localeCompare(b));
  const principal = partido === "PSOE" ? "Partido Popular" : "PSOE";
  const rival = elegido === TODOS || rivales.includes(elegido) ? elegido : principal;

  // Al cambiar de gobierno o de legislatura, los filtros vuelven a como estaban al entrar.
  const cambiarPeriodo = (periodo: { id: string; etapa: string }) => {
    setPeriodo(periodo);
    setRival("");
    setPerfiles([]);
  };

  return {
    rival, rivales: [TODOS, ...rivales], setRival,
    gobierno, partido, id, etapa,
    setId: (nuevo: string) => cambiarPeriodo({ id: nuevo, etapa: "" }),
    elegirEtapa: (e: Etapa) => cambiarPeriodo({ id: e.mandato.gobierno.id, etapa: e.mandato.id }),
    verTodas: () => cambiarPeriodo({ id, etapa: "" }),
    etapas: etapas(asuntos),
    periodo: `Gobierno de ${gobierno.presidente} (${gobierno.partido}) · ${etapa ? aniosDe(MANDATOS.find((m) => m.id === etapa)!) : "todas sus legislaturas"}`,
    gobiernos: conDatos.map((g) => ({ id: g.id, texto: `${g.presidente.split(" ").at(-1)} (${g.partido})` })),
    perfiles, setPerfiles,
    resumen,
    deLosDemas: anteUnPartido(delPeriodo, rival),
    alosDemas: delGobernante(delPeriodo, rival),
  };
}
