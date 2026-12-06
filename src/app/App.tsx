import { Pie } from "../shared/Pie/Pie.tsx";
import { Contacto } from "../shared/Contacto/Contacto.tsx";
import { Cabecera } from "../shared/Cabecera/Cabecera.tsx";
import { DatasetContext, useDatasetLoader } from "../shared/data/useDataset.ts";
import { EstadoVacio } from "../shared/EstadoVacio/EstadoVacio.tsx";
import { EsqueletoPantalla } from "./EsqueletoPantalla/EsqueletoPantalla.tsx";
import { fechaLarga } from "../shared/services/format.ts";
import { FichaEnlazada } from "./FichaEnlazada/FichaEnlazada.tsx";
import { SCREENS } from "./screens.tsx";
import { useScreen } from "./useScreen.ts";
import { useCambioDePantalla } from "./useCambioDePantalla.ts";
import "./App.css";

const PESTANAS = Object.entries(SCREENS).filter(([, s]) => !s.fueraDelMenu).map(([id, s]) => ({ id, texto: s.label, icono: s.icon }));

export function App() {
  const { screen, ficha } = useScreen();
  const state = useDatasetLoader();
  const principal = useCambioDePantalla(screen, SCREENS[screen].label);
  const meta = state.status === "ready" ? state.data.meta : null;
  return (
    <div className="app">
      <a className="app__saltar" href="#contenido">Saltar al contenido</a>
      <Cabecera pestanas={PESTANAS} activa={screen} fecha={meta && fechaLarga(meta.actualizado.slice(0, 10))} />
      <main id="contenido" ref={principal} tabIndex={-1}>
        {state.status === "loading" && <EsqueletoPantalla pantalla={screen} />}
        {state.status === "error" && (
          <>
            <EstadoVacio texto="No hemos podido cargar los datos." accion={{ texto: "Volver a intentarlo", onClick: () => location.reload() }} />
            {import.meta.env.DEV && <p className="muted">Ejecuta <code>npm run update</code></p>}
          </>
        )}
        {state.status === "ready" && (
          <DatasetContext value={state.data}>
            {SCREENS[screen].render()}
            {ficha && <FichaEnlazada key={ficha.id} ficha={ficha} pantalla={screen} />}
          </DatasetContext>
        )}
      </main>
      <Contacto />
      {meta && <Pie fecha={fechaLarga(meta.actualizado.slice(0, 10))} />}
    </div>
  );
}
