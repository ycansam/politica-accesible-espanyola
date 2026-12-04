import { useEffect, useLayoutEffect, useRef } from "react";
import "./InfiniteSentinel.css";

/** Añade lo anterior al acercarse arriba, sin que se mueva lo que se está mirando. */
export function PreviousSentinel({ hasPrevious, previous, shown }: { hasPrevious: boolean; previous: () => void; shown: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const ancla = useRef<{ el: Element; top: number } | null>(null);
  const cargar = useRef(() => {});
  cargar.current = () => {
    const el = ref.current?.parentElement?.querySelector("[data-fecha]");
    if (el) ancla.current = { el, top: el.getBoundingClientRect().top };
    previous();
  };

  useLayoutEffect(() => {
    if (!ancla.current) return;
    const { el, top } = ancla.current;
    ancla.current = null;
    window.scrollBy({ top: el.getBoundingClientRect().top - top, behavior: "instant" });
  }, [shown]);

  useEffect(() => {
    const target = ref.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => entry?.isIntersecting && cargar.current(), { rootMargin: "300px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [shown, hasPrevious]);

  if (!hasPrevious) return null;
  return (
    <div className="centinela" ref={ref}>
      <button onClick={() => cargar.current()}>Mostrar lo más reciente</button>
    </div>
  );
}
