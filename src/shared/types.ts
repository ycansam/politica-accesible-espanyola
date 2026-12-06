export type Rango = "Constitución" | "Ley Orgánica" | "Ley" | "Real Decreto-ley" | "Real Decreto Legislativo" | "Real Decreto";

export interface Norma {
  id: string;
  rango: Rango;
  titulo: string;
  /** Título en palabras de calle, revisado contra el nombre oficial. Si falta, se recorta el oficial. */
  sencillo?: string;
  numero: string;
  /** Fechas ISO AAAA-MM-DD. */
  disposicion: string;
  publicacion: string;
  vigencia: string | null;
  url: string;
}

export type Sentido = "si" | "no" | "abstencion" | "noVota";
export type Recuento = Record<Sentido, number>;

export interface GrupoVoto extends Recuento {
  grupo: string;
  escanos: number;
}

export interface Votacion {
  id: string;
  fecha: string;
  sesion: number;
  numero: number;
  titulo: string;
  expediente: string;
  asentimiento: boolean;
  aprobada: boolean;
  /** Síes exigidos si requiere mayoría absoluta; null si basta mayoría simple. */
  mayoriaExigida: number | null;
  totales: Recuento;
  grupos: GrupoVoto[];
  normaId: string | null;
}

export interface Meta {
  actualizado: string;
  ultimaPublicacion: string;
  ultimaVotacion: string | null;
  primeraVotacion: string | null;
  /** Días en que se votó, en orden. */
  diasVotacion: string[];
}

/** Expediente de una ley en las Cortes, con sus documentos oficiales. */
export interface Ficha {
  expediente: string;
  presentada: string | null;
  comision: string | null;
  pasos: { donde: string; fase: string; desde: string; hasta: string | null }[];
  documentos: { url: string; camara: "Congreso" | "Senado" }[];
}
