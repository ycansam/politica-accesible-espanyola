import { useId, useRef } from "react";
import { Icono } from "../Icono/Icono.tsx";
import { ESTILO, ESTILO_LEY } from "./estilo.ts";
import "./PreguntarIA.css";

/** Abre ChatGPT con la pregunta escrita, tras enseñarla. `politica`: pide también los argumentos a favor y en contra (leyes y normas). Solo lleva textos públicos: nunca nada elegido por quien visita. */
export function PreguntarIA({ pregunta, politica = false }: { pregunta: string; politica?: boolean }) {
  const aviso = useRef<HTMLDialogElement>(null);
  const titulo = useId();
  const cerrar = () => aviso.current?.close();
  const completa = `${pregunta}\n\n${politica ? ESTILO_LEY : ESTILO}`;
  return (
    <div className="preguntar-ia">
      <button className="preguntar-ia__boton" aria-haspopup="dialog" onClick={() => aviso.current?.showModal()}>
        <Icono nombre="externo" size={14} /> Preguntar a ChatGPT
      </button>
      {/* Su cierre no debe llegar a la ficha que lo contiene. */}
      <dialog ref={aviso} className="preguntar-ia__aviso" aria-labelledby={titulo} onClose={(e) => e.stopPropagation()} onCancel={(e) => e.stopPropagation()}>
        <h2 id={titulo}>Antes de preguntar a ChatGPT</h2>
        <p><strong>ChatGPT se puede equivocar:</strong> verifica los datos con el texto oficial. Su respuesta no es asesoramiento legal.</p>
        <p>Es un servicio externo de OpenAI, con sus condiciones y su privacidad. Se abrirá en otra pestaña. No escribas allí datos personales.</p>
        <p className="preguntar-ia__rotulo">Esto es lo que se le va a preguntar:</p>
        <blockquote className="preguntar-ia__pregunta" tabIndex={0}>{completa}</blockquote>
        <div className="preguntar-ia__botones">
          <button onClick={cerrar}>Cancelar</button>
          <a className="preguntar-ia__continuar" href={`https://chatgpt.com/?q=${encodeURIComponent(completa)}`} target="_blank" rel="noopener noreferrer" onClick={cerrar}>Entendido, abrir ChatGPT</a>
        </div>
      </dialog>
    </div>
  );
}
