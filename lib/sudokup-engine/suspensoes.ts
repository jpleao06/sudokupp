import { DadosCartaoEngine, DadosPartidaEngine, StatusSuspensao } from './types';

export interface SuspensaoCalculada {
  atletaId: string;
  cartaoOrigemId: string;
  partidaOrigemId: string;
  partidaCumprimentoId: string | null;
  status: StatusSuspensao;
}

export function processarSuspensoesPorCartoes(
  cartoes: DadosCartaoEngine[],
  partidas: DadosPartidaEngine[]
): SuspensaoCalculada[] {
  const cartoesVermelhos = cartoes.filter(c => c.tipo === 'VERMELHO');
  const suspensoes: SuspensaoCalculada[] = [];

  // Ordenar partidas por dataHora
  const partidasOrdenadas = [...partidas].sort(
    (a, b) => new Date(a.dataHora).getTime() - new Date(b.dataHora).getTime()
  );

  for (const cartao of cartoesVermelhos) {
    const partidaOrigem = partidas.find(p => p.id === cartao.partidaId);
    if (!partidaOrigem) continue;

    // Encontrar a PRÓXIMA partida da mesma equipe cadastrada/disputada após a partida do cartão
    const dataPartidaOrigem = new Date(partidaOrigem.dataHora).getTime();

    const proximasPartidasEquipe = partidasOrdenadas.filter(p => {
      if (p.id === partidaOrigem.id) return false;
      const dataP = new Date(p.dataHora).getTime();
      if (dataP <= dataPartidaOrigem) return false;
      return p.equipeCasaId === cartao.equipeId || p.equipeVisitanteId === cartao.equipeId;
    });

    const proximaPartida = proximasPartidasEquipe[0] || null;

    let status: StatusSuspensao = 'PENDENTE';
    if (proximaPartida && proximaPartida.status === 'ENCERRADA') {
      status = 'CUMPRIDA';
    }

    suspensoes.push({
      atletaId: cartao.atletaId,
      cartaoOrigemId: cartao.id,
      partidaOrigemId: partidaOrigem.id,
      partidaCumprimentoId: proximaPartida?.id || null,
      status,
    });
  }

  return suspensoes;
}

export function verificarAtletaSuspensoParaPartida(
  atletaId: string,
  partidaId: string,
  suspensoes: SuspensaoCalculada[]
): boolean {
  return suspensoes.some(
    s => s.atletaId === atletaId && s.partidaCumprimentoId === partidaId && s.status === 'PENDENTE'
  );
}
