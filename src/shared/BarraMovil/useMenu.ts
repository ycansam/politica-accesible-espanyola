import { useRef } from "react";

export function useMenu() {
  const ref = useRef<HTMLDialogElement>(null);
  return { ref, abrir: () => ref.current?.showModal(), cerrar: () => ref.current?.close() };
}
