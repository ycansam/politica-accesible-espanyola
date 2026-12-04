import { useState } from "react";
import { Segmentado } from "../../../shared/Segmentado/Segmentado.tsx";
import { Diccionario } from "./Diccionario/Diccionario.tsx";
import { Sencillo } from "./Sencillo/Sencillo.tsx";
import "./GlosarioScreen.css";

const VISTAS = [{ id: "sencillo", texto: "En sencillo" }, { id: "diccionario", texto: "Todas las palabras" }];

export function GlosarioScreen() {
  const [vista, setVista] = useState("sencillo");
  return (
    <article className="glosario">
      <header>
        <h1 className="glosario__titulo">Glosario</h1>
        <p>Las dudas más comunes, sin tecnicismos. Es un resumen: para los detalles manda la norma oficial.</p>
      </header>
      <div className="glosario__vista">
        <Segmentado etiqueta="Cómo verlo" opciones={VISTAS} valor={vista} onChange={setVista} />
      </div>
      {vista === "sencillo" ? <Sencillo /> : <Diccionario />}
    </article>
  );
}
