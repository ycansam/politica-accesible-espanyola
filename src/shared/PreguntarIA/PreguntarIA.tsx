import { useId, useRef } from "react";
import { Icono } from "../Icono/Icono.tsx";
import { ESTILO, ESTILO_LEY } from "./estilo.ts";
import "./PreguntarIA.css";

/** Abre ChatGPT con la pregunta escrita, tras avisar. `politica`: pide también el aviso de «trampa» y los intereses políticos (leyes y normas). Solo lleva textos públicos: nunca nada elegido por quien visita. */
export function PreguntarIA({ pregunta, politica = false }: { pregunta: string; politica?: boolean }) {
  const aviso = useRef<HTMLDialogElement>(null);
  const titulo = useId();
  const cerrar = () => aviso.current?.close();
  return (
    <div className="preguntar-ia">
      <button className="preguntar-ia__boton" aria-haspopup="dialog" onClick={() => aviso.current?.showModal()}>
        <Icono nombre="externo" size={14} /> Preguntar a ChatGPT
      </button>
      {/* Su cierre no debe llegar a la ficha que lo contiene. */}
      <dialog ref={aviso} className="preguntar-ia__aviso" aria-labelledby={titulo} onClose={(e) => e.stopPropagation()} onCancel={(e) => e.stopPropagation()}>
        <h2 id={titulo}>Antes de preguntar a ChatGPT</h2>
        <p className="preguntar-ia__alerta">ChatGPT también se puede equivocar: verifica los datos con el texto oficial.</p>
        <p>Es un servicio externo de OpenAI, ajeno a esta web. Se abrirá en otra pestaña con una pregunta ya escrita, y se aplican sus condiciones y su privacidad. No escribas allí datos personales.</p>
        <p>Su respuesta no es asesoramiento legal.</p>
        <div className="preguntar-ia__botones">
          <button onClick={cerrar}>Cancelar</button>
          <a className="preguntar-ia__continuar" href={`https://chatgpt.com/?q=${encodeURIComponent(`${pregunta}

${politica ? ESTILO_LEY : ESTILO}`)}`} target="_blank" rel="noopener noreferrer" onClick={cerrar}>Entendido, abrir ChatGPT</a>
        </div>
      </dialog>
    </div>
  );
}
