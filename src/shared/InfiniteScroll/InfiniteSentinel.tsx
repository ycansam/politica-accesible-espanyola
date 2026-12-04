import { useEffect, useRef } from "react";
import { Esqueleto } from "../Esqueleto/Esqueleto.tsx";
import "./InfiniteSentinel.css";

/** Pide más elementos cuando el final de la lista se acerca a la pantalla. El botón sirve sin scroll. */
export function InfiniteSentinel({ hasMore, more, shown }: { hasMore: boolean; more: () => void; shown: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const target = ref.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => entry?.isIntersecting && more(), { rootMargin: "600px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [more, shown, hasMore]);
  if (!hasMore) return null;
  return (
    <div className="centinela" ref={ref}>
      <Esqueleto n={3} />
      <button onClick={more}>Mostrar más</button>
    </div>
  );
}
