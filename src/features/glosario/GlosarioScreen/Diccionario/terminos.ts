import { SIN_DECIDIR, SIN_PLENO, SIN_TERMINAR } from "../../../../shared/Etiqueta/estados.ts";

export interface Apartado {
  id: string;
  titulo: string;
  terminos: { palabra: string; significado: string }[];
}

export const APARTADOS: Apartado[] = [
  { id: "paginas", titulo: "Las páginas de esta web", terminos: [
    { palabra: "Votaciones", significado: "Lo que el Congreso ha votado, haya salido adelante o no, y qué votó cada partido. Que algo aparezca aquí no significa que sea ley." },
    { palabra: "Leyes aprobadas", significado: "Lo que ya se publicó en el BOE. Incluye normas que el Gobierno aprueba sin que las vote el Congreso." },
    { palabra: "Calendario", significado: "Lo aprobado en un día, un mes o un año, y lo que aún espera decisión en esas fechas. Al abrir un día verás también las normas que empezaron a aplicarse." },
    { palabra: "Gobiernos", significado: "Un resumen de cada Gobierno desde 2012: cuánto de lo votado salió adelante y qué partidos apoyaron o rechazaron lo presentado." },
    { palabra: "Glosario", significado: "Esta página: las dudas más comunes y las palabras que verás, en sencillo." },
    { palabra: "Aviso legal y privacidad", significado: "Quién responde de la web, de dónde salen los datos, qué límites tienen y cómo se trata tu información." },
  ] },
  { id: "normas", titulo: "Tipos de normas", terminos: [
    { palabra: "Constitución", significado: "La norma más importante. Ninguna otra puede contradecirla." },
    { palabra: "Ley", significado: "La aprueban las Cortes (Congreso y Senado). Es obligatoria para todos." },
    { palabra: "Ley orgánica", significado: "Una ley para asuntos especialmente delicados, como los derechos fundamentales, las elecciones o los estatutos de autonomía. Exige la mayoría absoluta del Congreso: al menos 176 votos a favor en la votación final." },
    { palabra: "Real Decreto-ley (decreto urgente)", significado: "Lo aprueba el Gobierno en casos de urgencia y se aplica enseguida, con fuerza de ley. El Congreso tiene 30 días para confirmarlo o tumbarlo." },
    { palabra: "Real Decreto Legislativo", significado: "Lo aprueba el Gobierno porque las Cortes se lo encargan antes, por ejemplo para reunir varias leyes en un solo texto." },
    { palabra: "Real Decreto", significado: "Lo aprueba el Gobierno por su cuenta, sin votación en el Congreso, para desarrollar o aplicar las leyes. No puede ir contra ellas." },
  ] },
  { id: "gobierno", titulo: "¿Cuándo decide el Gobierno sin el Congreso?", terminos: [
    { palabra: "Para aplicar una ley", significado: "Con un real decreto concreta los detalles. El Congreso no lo vota." },
    { palabra: "Cuando hay urgencia", significado: "Con un decreto urgente. Entra en vigor sin esperar, pero necesita que el Congreso lo confirme en 30 días o deja de aplicarse." },
    { palabra: "Cuando las Cortes se lo encargan", significado: "Con un real decreto legislativo, dentro de los límites que le marquen." },
  ] },
  { id: "propuestas", titulo: "Quién propone una ley", terminos: [
    { palabra: "Proyecto de ley", significado: "La propuesta que presenta el Gobierno." },
    { palabra: "Proposición de ley", significado: "La propuesta que presenta un grupo del Congreso o del Senado, un parlamento autonómico o los ciudadanos." },
    { palabra: "Iniciativa popular", significado: "Una proposición apoyada con las firmas de al menos 500.000 ciudadanos. No vale para todos los temas." },
  ] },
  { id: "pasos", titulo: "Los pasos de una ley", terminos: [
    { palabra: "Toma en consideración", significado: "Primera votación de una proposición: decide solo si se estudia. Superarla no la convierte en ley." },
    { palabra: "Enmienda", significado: "Un cambio que se pide al texto." },
    { palabra: "Enmienda a la totalidad", significado: "Pide rechazar la ley entera o cambiarla por otro texto. Si gana la enmienda de rechazo, la ley se cae." },
    { palabra: "Comisión", significado: "Grupo reducido de diputados especializado en un tema, que estudia los textos y a veces los aprueba." },
    { palabra: "Pleno", significado: "La reunión de todos los diputados." },
    { palabra: "Senado", significado: "La otra cámara. Puede proponer cambios o vetar la ley; la última palabra la tiene el Congreso." },
    { palabra: "Convalidación y derogación", significado: "Convalidar un decreto urgente es confirmarlo. Derogar es dejarlo sin efecto." },
    { palabra: "BOE", significado: "Boletín Oficial del Estado. Una norma no obliga hasta que se publica allí." },
    { palabra: "Entrada en vigor", significado: "El día desde el que la norma se aplica. Puede ser posterior a su publicación." },
  ] },
  { id: "resultados", titulo: "Los resultados que verás", terminos: [
    { palabra: "Aprobada", significado: "Salió adelante." },
    { palabra: "Fracasó", significado: "Se votó y no consiguió los apoyos necesarios." },
    { palabra: "Sin terminar", significado: SIN_TERMINAR },
    { palabra: "Sin decidir", significado: SIN_DECIDIR },
    { palabra: "Aprobada solo en el Congreso", significado: "El Congreso la aprobó, pero no nos consta que pasara por el Senado y se publicara." },
    { palabra: "Aprobada sin voto final en el Pleno", significado: "Acabó siendo ley, pero la última votación que tenemos es un paso previo; la aprobación final no figura en nuestros datos." },
    { palabra: "Aprobada o rechazada sin el Pleno", significado: SIN_PLENO },
  ] },
  { id: "votos", titulo: "Palabras sobre las votaciones", terminos: [
    { palabra: "Mayoría simple", significado: "Más votos a favor que en contra." },
    { palabra: "Mayoría absoluta", significado: "Más de la mitad de todos los diputados: 176 de 350." },
    { palabra: "Abstención", significado: "Estar presente y no votar ni a favor ni en contra." },
    { palabra: "Asentimiento", significado: "Se aprueba sin contar votos porque nadie se opone." },
  ] },
  { id: "cortes", titulo: "Quién es quién", terminos: [
    { palabra: "Cortes Generales", significado: "El Congreso de los Diputados y el Senado juntos." },
    { palabra: "Grupo parlamentario", significado: "Los diputados que actúan juntos, normalmente de un mismo partido." },
    { palabra: "Grupo Mixto", significado: "Reúne a los partidos que no tienen grupo propio." },
    { palabra: "Legislatura", significado: "El periodo entre unas elecciones y las siguientes, como mucho cuatro años." },
    { palabra: "Disolución de las Cortes", significado: "Fin de la legislatura para convocar elecciones. Lo que estaba a medias se queda sin terminar." },
    { palabra: "Diputación Permanente", significado: "Un grupo reducido de diputados que actúa cuando el Pleno no puede reunirse, por vacaciones o porque las Cortes están disueltas." },
  ] },
];
