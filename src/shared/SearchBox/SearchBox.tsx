import { Icono } from "../Icono/Icono.tsx";
import "./SearchBox.css";

export function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder: string }) {
  return (
    <span className="search">
      <Icono nombre="buscar" />
      <input className="search__campo" type="search" aria-label={placeholder} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
    </span>
  );
}
