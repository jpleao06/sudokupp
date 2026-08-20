import { EquipeEstatistica, DadosPartidaEngine, Grupo } from './types';
import { calcularPontuacaoPartida } from './pontuacao';

export interface EquipeBase {
  id: string;
  nome: string;
  nomeCurto: string;
  slug: string;
  escudoUrl?: string | null;
  grupo: Grupo;
}

export function calcularClassificacaoGrupo(
  equipesDoGrupo: EquipeBase[],
  partidasDoGrupo: DadosPartidaEngine[]
): EquipeEstatistica[] {
  // Inicializar tabela estatística para todas as equipes do grupo
  const tabelaMap = new Map<string, EquipeEstatistica>();

  equipesDoGrupo.forEach(eq => {
    tabelaMap.set(eq.id, {
      equipeId: eq.id,
      nome: eq.nome,
      nomeCurto: eq.nomeCurto,
      slug: eq.slug,
      escudoUrl: eq.escudoUrl,
      grupo: eq.grupo,
      jogos: 0,
      vitorias: 0,
      vitoriasPenaltis: 0,
      derrotasPenaltis: 0,
      derrotas: 0,
      golsPro: 0,
      golsContra: 0,
      saldoGols: 0,
      pontos: 0,
    });
  });

  // Processar partidas encerradas
  const partidasEncerradas = partidasDoGrupo.filter(p => p.status === 'ENCERRADA');

  for (const partida of partidasEncerradas) {
    const statsCasa = tabelaMap.get(partida.equipeCasaId);
    const statsVisitante = tabelaMap.get(partida.equipeVisitanteId);

    if (!statsCasa || !statsVisitante) continue;

    const pontuacao = calcularPontuacaoPartida(partida);

    statsCasa.jogos += 1;
    statsVisitante.jogos += 1;

    // SOMENTE gols do tempo regulamentar contam para GP, GC e SG
    const gpCasa = partida.placarCasa || 0;
    const gpVisitante = partida.placarVisitante || 0;

    statsCasa.golsPro += gpCasa;
    statsCasa.golsContra += gpVisitante;

    statsVisitante.golsPro += gpVisitante;
    statsVisitante.golsContra += gpCasa;

    statsCasa.pontos += pontuacao.pontosCasa;
    statsVisitante.pontos += pontuacao.pontosVisitante;

    if (pontuacao.tipoVitoria === 'NORMAL') {
      if (pontuacao.vencedorId === partida.equipeCasaId) {
        statsCasa.vitorias += 1;
        statsVisitante.derrotas += 1;
      } else {
        statsVisitante.vitorias += 1;
        statsCasa.derrotas += 1;
      }
    } else if (pontuacao.tipoVitoria === 'PENALTIS') {
      if (pontuacao.vencedorId === partida.equipeCasaId) {
        statsCasa.vitoriasPenaltis += 1;
        statsVisitante.derrotasPenaltis += 1;
      } else {
        statsVisitante.vitoriasPenaltis += 1;
        statsCasa.derrotasPenaltis += 1;
      }
    }
  }

  // Recalcular saldo de gols
  tabelaMap.forEach(stats => {
    stats.saldoGols = stats.golsPro - stats.golsContra;
  });

  const tabela = Array.from(tabelaMap.values());

  // Ordenação pelos 5 critérios oficiais:
  // 1. Pontos
  // 2. Vitórias totais (Vitorias normais + Vitorias nos penaltis)
  // 3. Saldo de Gols
  // 4. Gols Marcados (Pro)
  // 5. Confronto Direto
  tabela.sort((a, b) => {
    if (b.pontos !== a.pontos) return b.pontos - a.pontos;

    const vitoriasTotaisA = a.vitorias + a.vitoriasPenaltis;
    const vitoriasTotaisB = b.vitorias + b.vitoriasPenaltis;
    if (vitoriasTotaisB !== vitoriasTotaisA) return vitoriasTotaisB - vitoriasTotaisA;

    if (b.saldoGols !== a.saldoGols) return b.saldoGols - a.saldoGols;
    if (b.golsPro !== a.golsPro) return b.golsPro - a.golsPro;

    // 5º Critério: Confronto Direto
    const confronto = partidasEncerradas.find(
      p =>
        (p.equipeCasaId === a.equipeId && p.equipeVisitanteId === b.equipeId) ||
        (p.equipeCasaId === b.equipeId && p.equipeVisitanteId === a.equipeId)
    );

    if (confronto && confronto.vencedorId) {
      if (confronto.vencedorId === a.equipeId) return -1;
      if (confronto.vencedorId === b.equipeId) return 1;
    }

    return a.nome.localeCompare(b.nome);
  });

  // Atribuir posições e marcar os 2 primeiros como classificados
  return tabela.map((eq, index) => ({
    ...eq,
    posicao: index + 1,
    classificado: index < 2,
  }));
}
