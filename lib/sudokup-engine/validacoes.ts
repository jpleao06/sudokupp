export const MAX_ATLETAS_POR_EQUIPE = 12;
export const MAX_EQUIPES_POR_EDICAO = 16;
export const MAX_EQUIPES_POR_GRUPO = 4;

export function validarLimiteAtletas(totalAtletasAtuais: number): { valido: boolean; mensagem?: string } {
  if (totalAtletasAtuais >= MAX_ATLETAS_POR_EQUIPE) {
    return {
      valido: false,
      mensagem: `Esta equipe já possui o limite de ${MAX_ATLETAS_POR_EQUIPE} atletas inscritos.`,
    };
  }
  return { valido: true };
}

export function validarParticipacaoEquipesNoGrupo(totalEquipesNoGrupo: number): { valido: boolean; mensagem?: string } {
  if (totalEquipesNoGrupo >= MAX_EQUIPES_POR_GRUPO) {
    return {
      valido: false,
      mensagem: `Cada grupo pode ter no máximo ${MAX_EQUIPES_POR_GRUPO} equipes.`,
    };
  }
  return { valido: true };
}
