import { EquipeEstatistica, DadosPartidaEngine } from './types';

export interface ConfrontoChaveamento {
  chaveIdentificador: string;
  fase: 'QUARTAS' | 'SEMIFINAL' | 'FINAL';
  equipeCasa?: { id: string; nome: string; escudoUrl?: string | null } | null;
  equipeVisitante?: { id: string; nome: string; escudoUrl?: string | null } | null;
  partida?: DadosPartidaEngine | null;
}

export interface ClassificadosFaseGrupos {
  a1: EquipeEstatistica;
  a2: EquipeEstatistica;
  b1: EquipeEstatistica;
  b2: EquipeEstatistica;
  c1: EquipeEstatistica;
  c2: EquipeEstatistica;
  d1: EquipeEstatistica;
  d2: EquipeEstatistica;
}

export function verificarFaseGruposCompleta(
  classificacoesPorGrupo: Record<string, EquipeEstatistica[]>,
  partidasGrupos?: DadosPartidaEngine[]
): boolean {
  const grupos = ['A', 'B', 'C', 'D'];

  // Verificar se todos os 4 grupos têm pelo menos 2 equipes
  for (const g of grupos) {
    const tabela = classificacoesPorGrupo[g];
    if (!tabela || tabela.length < 2) return false;
  }

  // Se a lista de partidas da fase de grupos for passada, verificar se todas estão encerradas
  if (partidasGrupos && partidasGrupos.length > 0) {
    return partidasGrupos.every(p => p.status === 'ENCERRADA');
  }

  // Fallback: verificar se todas as equipes jogaram pelo menos 1 partida
  for (const g of grupos) {
    const tabela = classificacoesPorGrupo[g];
    if (tabela.some(eq => eq.jogos === 0)) return false;
  }

  return true;
}

export function gerarParticipantesQuartas(classificacoesPorGrupo: Record<string, EquipeEstatistica[]>): ClassificadosFaseGrupos {
  const a = classificacoesPorGrupo['A'];
  const b = classificacoesPorGrupo['B'];
  const c = classificacoesPorGrupo['C'];
  const d = classificacoesPorGrupo['D'];

  if (!a || a.length < 2 || !b || b.length < 2 || !c || c.length < 2 || !d || d.length < 2) {
    throw new Error('Não é possível definir as Quartas de Final: Fase de Grupos ainda está incompleta.');
  }

  return {
    a1: a[0],
    a2: a[1],
    b1: b[0],
    b2: b[1],
    c1: c[0],
    c2: c[1],
    d1: d[0],
    d2: d[1],
  };
}

export function determinarCruzamentosQuartas(classificados: ClassificadosFaseGrupos) {
  return [
    { chaveIdentificador: 'QF1', equipeCasaId: classificados.a1.equipeId, equipeVisitanteId: classificados.b2.equipeId },
    { chaveIdentificador: 'QF2', equipeCasaId: classificados.c1.equipeId, equipeVisitanteId: classificados.d2.equipeId },
    { chaveIdentificador: 'QF3', equipeCasaId: classificados.b1.equipeId, equipeVisitanteId: classificados.a2.equipeId },
    { chaveIdentificador: 'QF4', equipeCasaId: classificados.d1.equipeId, equipeVisitanteId: classificados.c2.equipeId },
  ];
}

export function determinarCruzamentoSemifinaisOpcaoA(partidasQuartas: DadosPartidaEngine[]) {
  const qf1 = partidasQuartas.find(p => p.chaveIdentificador === 'QF1' && p.status === 'ENCERRADA');
  const qf2 = partidasQuartas.find(p => p.chaveIdentificador === 'QF2' && p.status === 'ENCERRADA');
  const qf3 = partidasQuartas.find(p => p.chaveIdentificador === 'QF3' && p.status === 'ENCERRADA');
  const qf4 = partidasQuartas.find(p => p.chaveIdentificador === 'QF4' && p.status === 'ENCERRADA');

  return {
    sf1: {
      chaveIdentificador: 'SF1',
      equipeCasaId: qf1?.vencedorId || null,
      equipeVisitanteId: qf2?.vencedorId || null,
      pronto: !!(qf1?.vencedorId && qf2?.vencedorId),
    },
    sf2: {
      chaveIdentificador: 'SF2',
      equipeCasaId: qf3?.vencedorId || null,
      equipeVisitanteId: qf4?.vencedorId || null,
      pronto: !!(qf3?.vencedorId && qf4?.vencedorId),
    },
  };
}

export function determinarCruzamentoFinal(partidasSemifinais: DadosPartidaEngine[]) {
  const sf1 = partidasSemifinais.find(p => p.chaveIdentificador === 'SF1' && p.status === 'ENCERRADA');
  const sf2 = partidasSemifinais.find(p => p.chaveIdentificador === 'SF2' && p.status === 'ENCERRADA');

  return {
    final: {
      chaveIdentificador: 'FINAL',
      equipeCasaId: sf1?.vencedorId || null,
      equipeVisitanteId: sf2?.vencedorId || null,
      pronto: !!(sf1?.vencedorId && sf2?.vencedorId),
    },
  };
}
