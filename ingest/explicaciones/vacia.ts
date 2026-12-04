/** Detecta la frase que solo repite el nombre («Proponía cambiar la ley X») sin decir para qué. */
const SOLO_CAMBIAR = /^Proponía (modificar|cambiar|reformar)\b/i;
const DICE_PARA_QUE = /\b(para|a fin de|con el fin|con objeto|en materia|en relación|en lo relativo|relativ[oa]|sobre|de modo|garantiz\w*|permit\w*|prohib\w*|elimin\w*|suprim\w*|ampli\w*|reduc\w*)\b/i;

export const noExplicaNada = (que: string): boolean => SOLO_CAMBIAR.test(que) && !DICE_PARA_QUE.test(que);
