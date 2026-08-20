import { DadosPartidaEngine } from './types';

export interface ResultadoPontuacao {
  pontosCasa: number;
  pontosVisitante: number;
  vencedorId: string | null;
  tipoVitoria: 'NORMAL' | 'PENALTIS' | 'NENHUMA';
}

export function calcularPontuacaoPartida(partida: DadosPartidaEngine): ResultadoPontuacao {
  if (partida.status !== 'ENCERRADA') {
    return { pontosCasa: 0, pontosVisitante: 0, vencedorId: null, tipoVitoria: 'NENHUMA' };
  }

  const { placarCasa, placarVisitante, houvePenaltis, penaltisCasa, penaltisVisitante, equipeCasaId, equipeVisitanteId } = partida;

  if (placarCasa === null || placarCasa === undefined || placarVisitante === null || placarVisitante === undefined) {
    return { pontosCasa: 0, pontosVisitante: 0, vencedorId: null, tipoVitoria: 'NENHUMA' };
  }

  // Vitória no Tempo Normal
  if (placarCasa > placarVisitante) {
    return {
      pontosCasa: 3,
      pontosVisitante: 0,
      vencedorId: equipeCasaId,
      tipoVitoria: 'NORMAL',
    };
  }

  if (placarVisitante > placarCasa) {
    return {
      pontosCasa: 0,
      pontosVisitante: 3,
      vencedorId: equipeVisitanteId,
      tipoVitoria: 'NORMAL',
    };
  }

  // Empate no tempo normal -> Decisão nos Pênaltis OBRIGATÓRIA
  if (houvePenaltis && penaltisCasa !== null && penaltisCasa !== undefined && penaltisVisitante !== null && penaltisVisitante !== undefined) {
    if (penaltisCasa > penaltisVisitante) {
      return {
        pontosCasa: 2,
        pontosVisitante: 1,
        vencedorId: equipeCasaId,
        tipoVitoria: 'PENALTIS',
      };
    } else if (penaltisVisitante > penaltisCasa) {
      return {
        pontosCasa: 1,
        pontosVisitante: 2,
        vencedorId: equipeVisitanteId,
        tipoVitoria: 'PENALTIS',
      };
    }
  }

  throw new Error(`Partida empatada (${placarCasa} x ${placarVisitante}) requer resultado válido de disputa de pênaltis.`);
}
