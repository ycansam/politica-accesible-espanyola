import { useRef } from "react";

export function useMenuLateral() {
  const ref = useRef<HTMLDialogElement>(null);
  return { ref, abrir: () => ref.current?.showModal(), cerrar: () => ref.current?.close() };
}
