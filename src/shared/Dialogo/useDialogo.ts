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
  return { ref, caja, tituloId, cerrar: () => ref.current?.close() };
}
