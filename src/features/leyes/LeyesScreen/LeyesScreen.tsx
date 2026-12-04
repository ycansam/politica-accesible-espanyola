import { MarcaFiltro } from "../../../shared/MarcaFiltro/MarcaFiltro.tsx";
import { BarraFiltros } from "../../../shared/BarraFiltros/BarraFiltros.tsx";
import { EstadoVacio } from "../../../shared/EstadoVacio/EstadoVacio.tsx";
import { LineaTiempo } from "../../../shared/LineaTiempo/LineaTiempo.tsx";
import { ListaAgrupada } from "../../../shared/ListaAgrupada/ListaAgrupada.tsx";
import { NormaCard } from "../../../shared/NormaCard/NormaCard.tsx";
import { Pantalla } from "../../../shared/Pantalla/Pantalla.tsx";
import { SearchBox } from "../../../shared/SearchBox/SearchBox.tsx";
import { Segmentado } from "../../../shared/Segmentado/Segmentado.tsx";
import { BandaGobierno } from "./BandaGobierno/BandaGobierno.tsx";
import { useLeyes } from "./useLeyes.ts";
import "./LeyesScreen.css";

export function LeyesScreen() {
  const s = useLeyes();
  return (
    <Pantalla titulo="Leyes y decretos aprobados" subtitulo="Lo que ya se ha publicado en el BOE, el boletín oficial. De lo más nuevo a lo más antiguo."
      nota={<><strong>Aquí solo está lo que se publicó en el BOE.</strong> No aparece lo rechazado ni lo que se quedó a medias, y no todo lo votó el Congreso: algunos decretos los aprueba solo el Gobierno. Para ver qué se votó y quién lo apoyó, entra en «Votaciones».</>}
      activos={s.activos.length} onRestablecer={s.activos.length ? s.restablecer : undefined} filtros={
      <>
          <BarraFiltros>
            <MarcaFiltro activo={!!s.texto}>
              <SearchBox value={s.texto} onChange={s.setTexto} placeholder="¿Qué buscas? Vivienda, pensiones…" />
            </MarcaFiltro>
            <MarcaFiltro activo={!!s.tema}>
              <label className="leyes__tema">
                Tema
                <select value={s.tema} onChange={(e) => s.setTema(e.target.value)}>
                  <option value="">Todos</option>
                  {s.temas.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
            </MarcaFiltro>
            <MarcaFiltro activo={s.filtro !== "leyes"}>
              <Segmentado etiqueta="Tipo" opciones={s.tipos} valor={s.filtro} onChange={s.setFiltro} />
            </MarcaFiltro>
          </BarraFiltros>
          <p className="muted">{s.frase}</p>
        </>
    }>
      <LineaTiempo mandatos={s.mandatos} onSaltar={s.saltar} />
      <ListaAgrupada grupos={s.grupos} id={(n) => n.id} fecha={(n) => n.disposicion} render={(n) => <NormaCard norma={n} />} pager={s.pager}
        cabecera={(clave, anterior) => {
          const id = clave.split("|")[0]!;
          return anterior?.split("|")[0] === id ? null : <BandaGobierno id={id} total={s.totalDe(id)} />;
        }}
        fin={`Ya lo has visto todo: ${s.total.toLocaleString("es-ES")} normas.`}
        vacio={<EstadoVacio texto="No hay normas con estos filtros." accion={{ texto: "Quitar filtros", onClick: s.quitarFiltros }} />} />
    </Pantalla>
  );
}
