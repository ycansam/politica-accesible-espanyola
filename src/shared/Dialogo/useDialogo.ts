import { useEffect, useId, useRef } from "react";

export function useDialogo() {
  const ref = useRef<HTMLDialogElement>(null);
  const caja = useRef<HTMLDivElement>(null);
  const tituloId = useId();
  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
    // Sin esto el navegador enfoca el primer botón y aparece rodeado nada más abrir.
    caja.current?.focus();
  }, []);
  // La ficha se despide antes de cerrarse; si se cerrase ya, desaparecería de golpe.
  const cerrar = () => {
    const dialogo = ref.current;
    if (!dialogo) return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return dialogo.close();
    dialogo.classList.add("dialogo--saliendo");
    window.setTimeout(() => dialogo.close(), 300);
  };
  return { ref, caja, tituloId, cerrar };
}
