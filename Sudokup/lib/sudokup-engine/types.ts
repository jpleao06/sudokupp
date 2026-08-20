export type StatusEdicao = 'RASCUNHO' | 'INSCRICOES' | 'EM_ANDAMENTO' | 'FINALIZADA';
export type FasePartida = 'GRUPOS' | 'QUARTAS' | 'SEMIFINAL' | 'FINAL';
export type Grupo = 'A' | 'B' | 'C' | 'D';
export type StatusPartida = 'AGENDADA' | 'EM_ANDAMENTO' | 'ENCERRADA' | 'ADIADA' | 'CANCELADA';
export type TipoCartao = 'AMARELO' | 'VERMELHO';
export type StatusSuspensao = 'PENDENTE' | 'CUMPRIDA' | 'CANCELADA';

export interface EquipeEstatistica {
  equipeId: string;
  nome: string;
  nomeCurto: string;
  slug: string;
  escudoUrl?: string | null;
  grupo: Grupo;
  jogos: number;
  vitorias: number;
  vitoriasPenaltis: number;
  derrotasPenaltis: number;
  derrotas: number;
  golsPro: number;
  golsContra: number;
  saldoGols: number;
  pontos: number;
  posicao?: number;
  classificado?: boolean;
}

export interface DadosPartidaEngine {
  id: string;
  fase: FasePartida;
  grupo?: Grupo | null;
  chaveIdentificador?: string | null;
  equipeCasaId: string;
  equipeVisitanteId: string;
  placarCasa?: number | null;
  placarVisitante?: number | null;
  houvePenaltis: boolean;
  penaltisCasa?: number | null;
  penaltisVisitante?: number | null;
  vencedorId?: string | null;
  status: StatusPartida;
  dataHora: Date | string;
}

export interface DadosGolEngine {
  id: string;
  partidaId: string;
  atletaId: string;
  equipeId: string;
  minuto?: number | null;
}

export interface DadosCartaoEngine {
  id: string;
  partidaId: string;
  atletaId: string;
  equipeId: string;
  tipo: TipoCartao;
  minuto?: number | null;
}

export interface ArtilheiroStats {
  atletaId: string;
  nomeAtleta: string;
  numeroCamisa?: number | null;
  equipeId: string;
  nomeEquipe: string;
  escudoUrl?: string | null;
  gols: number;
}
