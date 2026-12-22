/** Un hemiciclo de escaños iguales, sin colores: ninguno destaca sobre otro. El mismo dibujo está en `public/favicon.svg`. */
export function Logo({ size = 26 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <circle cx="2.4" cy="17.0" r="1.6" />
      <circle cx="3.69" cy="12.2" r="1.6" />
      <circle cx="7.2" cy="8.69" r="1.6" />
      <circle cx="12.0" cy="7.4" r="1.6" />
      <circle cx="16.8" cy="8.69" r="1.6" />
      <circle cx="20.31" cy="12.2" r="1.6" />
      <circle cx="21.6" cy="17.0" r="1.6" />
      <circle cx="7.0" cy="17.0" r="1.6" />
      <circle cx="9.5" cy="12.67" r="1.6" />
      <circle cx="14.5" cy="12.67" r="1.6" />
      <circle cx="17.0" cy="17.0" r="1.6" />
    </svg>
  );
}
