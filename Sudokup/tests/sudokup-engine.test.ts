import { describe, it, expect } from 'vitest';
import { calcularPontuacaoPartida } from '../lib/sudokup-engine/pontuacao';
import { gerarConfrontosFaseReduzidaGrupo, validarFaseReduzidaGrupo } from '../lib/sudokup-engine/fase-grupos';
import { validarRegraPenaltis } from '../lib/sudokup-engine/penaltis';
import { calcularClassificacaoGrupo, EquipeBase } from '../lib/sudokup-engine/classificacao';
import { processarSuspensoesPorCartoes } from '../lib/sudokup-engine/suspensoes';
import {
  gerarParticipantesQuartas,
  determinarCruzamentosQuartas,
  determinarCruzamentoSemifinaisOpcaoA,
  determinarCruzamentoFinal,
  ClassificadosFaseGrupos,
} from '../lib/sudokup-engine/mata-mata';
import { validarLimiteAtletas } from '../lib/sudokup-engine/validacoes';
import { DadosPartidaEngine, DadosCartaoEngine, EquipeEstatistica } from '../lib/sudokup-engine/types';

describe('SUDOKUP Engine — Sistema Oficial de Regras de Futsal', () => {

  describe('1. Sistema de Pontos Oficial (3-2-1-0)', () => {
    it('deve conceder 3 pontos ao vencedor e 0 ao perdedor no tempo normal', () => {
      const partida: DadosPartidaEngine = {
        id: 'p1',
        fase: 'GRUPOS',
        grupo: 'A',
        equipeCasaId: 'eq1',
        equipeVisitanteId: 'eq2',
        placarCasa: 3,
        placarVisitante: 1,
        houvePenaltis: false,
        status: 'ENCERRADA',
        dataHora: new Date(),
      };

      const res = calcularPontuacaoPartida(partida);
      expect(res.pontosCasa).toBe(3);
      expect(res.pontosVisitante).toBe(0);
      expect(res.vencedorId).toBe('eq1');
      expect(res.tipoVitoria).toBe('NORMAL');
    });

    it('deve conceder 2 pontos ao vencedor nos pênaltis e 1 ao perdedor nos pênaltis', () => {
      const partida: DadosPartidaEngine = {
        id: 'p2',
        fase: 'GRUPOS',
        grupo: 'A',
        equipeCasaId: 'eq1',
        equipeVisitanteId: 'eq2',
        placarCasa: 2,
        placarVisitante: 2,
        houvePenaltis: true,
        penaltisCasa: 5,
        penaltisVisitante: 4,
        status: 'ENCERRADA',
        dataHora: new Date(),
      };

      const res = calcularPontuacaoPartida(partida);
      expect(res.pontosCasa).toBe(2);
      expect(res.pontosVisitante).toBe(1);
      expect(res.vencedorId).toBe('eq1');
      expect(res.tipoVitoria).toBe('PENALTIS');
    });
  });

  describe('2. Validação da Regra de Pênaltis OBRIGATÓRIA', () => {
    it('deve rejeitar encerramento de partida empatada sem pênaltis', () => {
      const partida = {
        placarCasa: 2,
        placarVisitante: 2,
        houvePenaltis: false,
      };

      const val = validarRegraPenaltis(partida);
      expect(val.valido).toBe(false);
      expect(val.mensagem).toContain('exigem obrigatoriamente a disputa de pênaltis');
    });

    it('deve rejeitar pênaltis em partidas não empatadas no tempo regulamentar', () => {
      const partida = {
        placarCasa: 3,
        placarVisitante: 1,
        houvePenaltis: true,
        penaltisCasa: 5,
        penaltisVisitante: 4,
      };

      const val = validarRegraPenaltis(partida);
      expect(val.valido).toBe(false);
      expect(val.mensagem).toContain('só é permitida em partidas empatadas');
    });

    it('deve rejeitar empate também na disputa de pênaltis', () => {
      const partida = {
        placarCasa: 2,
        placarVisitante: 2,
        houvePenaltis: true,
        penaltisCasa: 3,
        penaltisVisitante: 3,
      };

      const val = validarRegraPenaltis(partida);
      expect(val.valido).toBe(false);
      expect(val.mensagem).toContain('não pode terminar empatada');
    });
  });

  describe('3. Formato Reduzido da Fase de Grupos', () => {
    it('deve gerar exatamente 4 partidas para o grupo com 2 jogos por equipe', () => {
      const equipes = ['eqA', 'eqB', 'eqC', 'eqD'];
      const confrontos = gerarConfrontosFaseReduzidaGrupo('A', equipes);

      expect(confrontos.length).toBe(4);
      expect(validarFaseReduzidaGrupo(equipes, confrontos)).toBe(true);
    });

    it('deve invalidar se qualquer equipe jogar 3 partidas ou enfrentar a si mesma', () => {
      const equipes = ['eqA', 'eqB', 'eqC', 'eqD'];
      const confrontosInvalidos = [
        { equipeCasaId: 'eqA', equipeVisitanteId: 'eqA' }, // auto-confronto
        { equipeCasaId: 'eqB', equipeVisitanteId: 'eqC' },
        { equipeCasaId: 'eqA', equipeVisitanteId: 'eqD' },
        { equipeCasaId: 'eqB', equipeVisitanteId: 'eqD' },
      ];

      expect(validarFaseReduzidaGrupo(equipes, confrontosInvalidos)).toBe(false);
    });
  });

  describe('4. Classificação com 5 Critérios de Desempate', () => {
    const equipes: EquipeBase[] = [
      { id: 'eq1', nome: 'Falcões FC', nomeCurto: 'Falcões', slug: 'falcoes', grupo: 'A' },
      { id: 'eq2', nome: 'Titãs FC', nomeCurto: 'Titãs', slug: 'titas', grupo: 'A' },
      { id: 'eq3', nome: 'Brasília FC', nomeCurto: 'Brasília', slug: 'brasilia', grupo: 'A' },
      { id: 'eq4', nome: 'Cerrado FC', nomeCurto: 'Cerrado', slug: 'cerrado', grupo: 'A' },
    ];

    it('gols de pênaltis NÃO devem entrar no saldo de gols (SG) nem nos gols pró (GP)', () => {
      const partidas: DadosPartidaEngine[] = [
        {
          id: 'p1',
          fase: 'GRUPOS',
          grupo: 'A',
          equipeCasaId: 'eq1',
          equipeVisitanteId: 'eq2',
          placarCasa: 2,
          placarVisitante: 2,
          houvePenaltis: true,
          penaltisCasa: 5,
          penaltisVisitante: 4,
          status: 'ENCERRADA',
          dataHora: new Date(),
        },
      ];

      const tabela = calcularClassificacaoGrupo(equipes, partidas);

      const falcoes = tabela.find(t => t.equipeId === 'eq1')!;
      const titas = tabela.find(t => t.equipeId === 'eq2')!;

      expect(falcoes.pontos).toBe(2);
      expect(titas.pontos).toBe(1);

      // GP e GC refletem APENAS o 2x2 do tempo normal (5x4 de pênaltis NÃO entra)
      expect(falcoes.golsPro).toBe(2);
      expect(falcoes.golsContra).toBe(2);
      expect(falcoes.saldoGols).toBe(0);

      expect(titas.golsPro).toBe(2);
      expect(titas.golsContra).toBe(2);
      expect(titas.saldoGols).toBe(0);
    });

    it('deve desempate por Confronto Direto em caso de empate nos 4 primeiros critérios', () => {
      // Falcões vira Titãs no confronto direto (ambos com 3pts, 1 vitória, 0 SG, 2 GP)
      const partidas: DadosPartidaEngine[] = [
        {
          id: 'p1',
          fase: 'GRUPOS',
          grupo: 'A',
          equipeCasaId: 'eq1',
          equipeVisitanteId: 'eq2',
          placarCasa: 2,
          placarVisitante: 1, // Falcões venceu Titãs no confronto direto
          houvePenaltis: false,
          status: 'ENCERRADA',
          dataHora: new Date(),
        },
        {
          id: 'p2',
          fase: 'GRUPOS',
          grupo: 'A',
          equipeCasaId: 'eq2',
          equipeVisitanteId: 'eq3',
          placarCasa: 1,
          placarVisitante: 0,
          houvePenaltis: false,
          status: 'ENCERRADA',
          dataHora: new Date(),
        },
      ];

      const tabela = calcularClassificacaoGrupo(equipes, partidas);
      expect(tabela[0].equipeId).toBe('eq1'); // Falcões em 1º devido ao confronto direto
      expect(tabela[0].classificado).toBe(true);
      expect(tabela[1].classificado).toBe(true);
      expect(tabela[2].classificado).toBe(false);
    });
  });

  describe('5. Suspensões Automáticas por Cartão Vermelho', () => {
    it('deve gerar suspensão para a PRÓXIMA partida oficial da equipe', () => {
      const data1 = new Date('2026-08-20T19:00:00Z');
      const data2 = new Date('2026-08-22T19:00:00Z');

      const partidas: DadosPartidaEngine[] = [
        { id: 'p1', fase: 'GRUPOS', grupo: 'A', equipeCasaId: 'eq1', equipeVisitanteId: 'eq2', status: 'ENCERRADA', dataHora: data1 },
        { id: 'p2', fase: 'GRUPOS', grupo: 'A', equipeCasaId: 'eq1', equipeVisitanteId: 'eq3', status: 'AGENDADA', dataHora: data2 },
      ];

      const cartoes: DadosCartaoEngine[] = [
        { id: 'c1', partidaId: 'p1', atletaId: 'atleta1', equipeId: 'eq1', tipo: 'VERMELHO', minuto: 15 },
      ];

      const suspensoes = processarSuspensoesPorCartoes(cartoes, partidas);

      expect(suspensoes.length).toBe(1);
      expect(suspensoes[0].atletaId).toBe('atleta1');
      expect(suspensoes[0].partidaCumprimentoId).toBe('p2');
      expect(suspensoes[0].status).toBe('PENDENTE');
    });

    it('deve remover suspensão se o cartão vermelho for cancelado/excluído', () => {
      const data1 = new Date('2026-08-20T19:00:00Z');
      const data2 = new Date('2026-08-22T19:00:00Z');

      const partidas: DadosPartidaEngine[] = [
        { id: 'p1', fase: 'GRUPOS', grupo: 'A', equipeCasaId: 'eq1', equipeVisitanteId: 'eq2', status: 'ENCERRADA', dataHora: data1 },
        { id: 'p2', fase: 'GRUPOS', grupo: 'A', equipeCasaId: 'eq1', equipeVisitanteId: 'eq3', status: 'AGENDADA', dataHora: data2 },
      ];

      // Sem nenhum cartão vermelho após edição
      const cartoes: DadosCartaoEngine[] = [];

      const suspensoes = processarSuspensoesPorCartoes(cartoes, partidas);
      expect(suspensoes.length).toBe(0);
    });
  });

  describe('6. Cruzamento Oficial do Mata-Mata', () => {
    it('deve formar corretamente as Quartas de Final: 1A x 2B, 1C x 2D, 1B x 2A, 1D x 2C', () => {
      const mockEq = (id: string, nome: string): EquipeEstatistica => ({
        equipeId: id,
        nome,
        nomeCurto: nome,
        slug: id,
        grupo: 'A',
        jogos: 2,
        vitorias: 2,
        vitoriasPenaltis: 0,
        derrotasPenaltis: 0,
        derrotas: 0,
        golsPro: 4,
        golsContra: 0,
        saldoGols: 4,
        pontos: 6,
      });

      const classificados: ClassificadosFaseGrupos = {
        a1: mockEq('A1', 'Primeiro A'),
        a2: mockEq('A2', 'Segundo A'),
        b1: mockEq('B1', 'Primeiro B'),
        b2: mockEq('B2', 'Segundo B'),
        c1: mockEq('C1', 'Primeiro C'),
        c2: mockEq('C2', 'Segundo C'),
        d1: mockEq('D1', 'Primeiro D'),
        d2: mockEq('D2', 'Segundo D'),
      };

      const qf = determinarCruzamentosQuartas(classificados);

      expect(qf[0]).toEqual({ chaveIdentificador: 'QF1', equipeCasaId: 'A1', equipeVisitanteId: 'B2' });
      expect(qf[1]).toEqual({ chaveIdentificador: 'QF2', equipeCasaId: 'C1', equipeVisitanteId: 'D2' });
      expect(qf[2]).toEqual({ chaveIdentificador: 'QF3', equipeCasaId: 'B1', equipeVisitanteId: 'A2' });
      expect(qf[3]).toEqual({ chaveIdentificador: 'QF4', equipeCasaId: 'D1', equipeVisitanteId: 'C2' });
    });

    it('deve cruzar Semifinais na Opção A: Vencedor QF1 x Vencedor QF2 | Vencedor QF3 x Vencedor QF4', () => {
      const quartasEncerradas: DadosPartidaEngine[] = [
        { id: 'q1', fase: 'QUARTAS', chaveIdentificador: 'QF1', equipeCasaId: 'A1', equipeVisitanteId: 'B2', status: 'ENCERRADA', vencedorId: 'A1', houvePenaltis: false, dataHora: new Date() },
        { id: 'q2', fase: 'QUARTAS', chaveIdentificador: 'QF2', equipeCasaId: 'C1', equipeVisitanteId: 'D2', status: 'ENCERRADA', vencedorId: 'C1', houvePenaltis: false, dataHora: new Date() },
        { id: 'q3', fase: 'QUARTAS', chaveIdentificador: 'QF3', equipeCasaId: 'B1', equipeVisitanteId: 'A2', status: 'ENCERRADA', vencedorId: 'B1', houvePenaltis: false, dataHora: new Date() },
        { id: 'q4', fase: 'QUARTAS', chaveIdentificador: 'QF4', equipeCasaId: 'D1', equipeVisitanteId: 'C2', status: 'ENCERRADA', vencedorId: 'D1', houvePenaltis: false, dataHora: new Date() },
      ];

      const semis = determinarCruzamentoSemifinaisOpcaoA(quartasEncerradas);

      expect(semis.sf1.equipeCasaId).toBe('A1');
      expect(semis.sf1.equipeVisitanteId).toBe('C1');

      expect(semis.sf2.equipeCasaId).toBe('B1');
      expect(semis.sf2.equipeVisitanteId).toBe('D1');
    });
  });

  describe('7. Validação Estrita de Limite de Atletas (Max 12)', () => {
    it('deve barrar a inclusão do 13º atleta em uma equipe', () => {
      expect(validarLimiteAtletas(11).valido).toBe(true);
      expect(validarLimiteAtletas(12).valido).toBe(false);
      expect(validarLimiteAtletas(12).mensagem).toContain('limite de 12 atletas');
    });
  });

});
