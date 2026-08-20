import { DadosPartidaEngine } from './types';

export function validarRegraPenaltis(partida: Partial<DadosPartidaEngine>): { valido: boolean; mensagem?: string } {
  const { placarCasa, placarVisitante, houvePenaltis, penaltisCasa, penaltisVisitante } = partida;

  if (placarCasa === null || placarCasa === undefined || placarVisitante === null || placarVisitante === undefined) {
    return { valido: false, mensagem: 'Informe o placar do tempo regulamentar.' };
  }

  // Se não foi empate, NÃO pode ter pênaltis
  if (placarCasa !== placarVisitante) {
    if (houvePenaltis || (penaltisCasa !== undefined && penaltisCasa !== null && penaltisCasa > 0) || (penaltisVisitante !== undefined && penaltisVisitante !== null && penaltisVisitante > 0)) {
      return { valido: false, mensagem: 'Disputa de pênaltis só é permitida em partidas empatadas no tempo regulamentar.' };
    }
    return { valido: true };
  }

  // Se FOI EMPATE, OBRIGATORIAMENTE exige disputa de pênaltis
  if (!houvePenaltis) {
    return { valido: false, mensagem: 'Partidas empatadas no tempo regulamentar exigem obrigatoriamente a disputa de pênaltis.' };
  }

  if (penaltisCasa === null || penaltisCasa === undefined || penaltisVisitante === null || penaltisVisitante === undefined) {
    return { valido: false, mensagem: 'Informe os gols de cada equipe na disputa de pênaltis.' };
  }

  if (penaltisCasa === penaltisVisitante) {
    return { valido: false, mensagem: 'A disputa de pênaltis não pode terminar empatada. Uma equipe deve vencer.' };
  }

  return { valido: true };
}
