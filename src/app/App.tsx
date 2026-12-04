import { Enlace } from "../shared/navegacion/Enlace.tsx";
import { Cabecera } from "../shared/Cabecera/Cabecera.tsx";
import { DatasetContext, useDatasetLoader } from "../shared/data/useDataset.ts";
import { EstadoVacio } from "../shared/EstadoVacio/EstadoVacio.tsx";
import { Esqueleto } from "../shared/Esqueleto/Esqueleto.tsx";
import { fechaLarga } from "../shared/services/format.ts";
import { FichaEnlazada } from "./FichaEnlazada/FichaEnlazada.tsx";
import { SCREENS } from "./screens.tsx";
import { useScreen } from "./useScreen.ts";
import "./App.css";

const PESTANAS = Object.entries(SCREENS).filter(([, s]) => !s.fueraDelMenu).map(([id, s]) => ({ id, texto: s.label, icono: s.icon }));

export function App() {
  const { screen, ficha } = useScreen();
  const state = useDatasetLoader();
  const meta = state.status === "ready" ? state.data.meta : null;
  return (
    <div className="app">
      <Cabecera pestanas={PESTANAS} activa={screen} fecha={meta && fechaLarga(meta.actualizado.slice(0, 10))} />
      <main>
        {state.status === "loading" && <><p>Cargando las leyes…</p><Esqueleto n={6} /></>}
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
      {meta && (
        <footer className="app__pie muted">
          <p><strong>Títulos y resúmenes generados con inteligencia artificial: pueden contener errores. Los datos válidos son los oficiales.</strong></p>
          <p>
            Actualizado el {fechaLarga(meta.actualizado.slice(0, 10))} · BOE, Congreso y <a href="https://github.com/migueltubia/escrutinio">escrutinio</a> (MIT) · Web independiente · <Enlace ruta="legal">Aviso legal, privacidad y condiciones</Enlace>
          </p>
        </footer>
      )}
    </div>
  );
}
