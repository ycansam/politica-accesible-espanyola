import { Icono } from "../Icono/Icono.tsx";
import "./EnlaceBoe.css";

export function EnlaceBoe({ url }: { url: string }) {
  return (
    <a className="enlace-boe" href={url} target="_blank" rel="noreferrer">
      <Icono nombre="externo" size={14} /> Texto oficial en el BOE
    </a>
  );
}
