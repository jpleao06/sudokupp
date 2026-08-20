import { prisma } from '@/lib/prisma/client';
import { calcularPontuacaoPartida } from '@/lib/sudokup-engine/pontuacao';
import { validarRegraPenaltis } from '@/lib/sudokup-engine/penaltis';
import { processarSuspensoesPorCartoes } from '@/lib/sudokup-engine/suspensoes';
import { TipoCartao, FasePartida, Grupo, StatusPartida } from '@/lib/sudokup-engine/types';

export interface LançamentoResultadoInput {
  partidaId: string;
  placarCasa: number;
  placarVisitante: number;
  houvePenaltis: boolean;
  penaltisCasa?: number | null;
  penaltisVisitante?: number | null;
  gols: { atletaId: string; equipeId: string; minuto?: number }[];
  cartoes: { atletaId: string; equipeId: string; tipo: TipoCartao; minuto?: number }[];
}

export async function obterPartidaPorId(partidaId: string) {
  return await prisma.partida.findUnique({
    where: { id: partidaId },
    include: {
      edicao: true,
      equipeCasa: {
        include: {
          participacoes: {
            include: {
              atletas: {
                where: { ativo: true },
                include: {
                  gols: true,
                  cartoes: true,
                  suspensoes: true,
                },
                orderBy: { numeroCamisa: 'asc' },
              },
            },
          },
        },
      },
      equipeVisitante: {
        include: {
          participacoes: {
            include: {
              atletas: {
                where: { ativo: true },
                include: {
                  gols: true,
                  cartoes: true,
                  suspensoes: true,
                },
                orderBy: { numeroCamisa: 'asc' },
              },
            },
          },
        },
      },
      vencedor: true,
      gols: {
        include: {
          atleta: true,
          equipe: true,
        },
        orderBy: { minuto: 'asc' },
      },
      cartoes: {
        include: {
          atleta: true,
          equipe: true,
        },
        orderBy: { minuto: 'asc' },
      },
    },
  });
}

export async function listarPartidas(filtro?: {
  edicaoId?: string;
  fase?: FasePartida;
  grupo?: Grupo;
  status?: StatusPartida;
}) {
  const edicaoAtiva = filtro?.edicaoId
    ? await prisma.edicao.findUnique({ where: { id: filtro.edicaoId } })
    : await prisma.edicao.findFirst({ where: { ativa: true } });

  if (!edicaoAtiva) return [];

  return await prisma.partida.findMany({
    where: {
      edicaoId: edicaoAtiva.id,
      ...(filtro?.fase && { fase: filtro.fase }),
      ...(filtro?.grupo && { grupo: filtro.grupo }),
      ...(filtro?.status && { status: filtro.status }),
    },
    include: {
      equipeCasa: true,
      equipeVisitante: true,
      vencedor: true,
      gols: {
        include: { atleta: true },
      },
      cartoes: {
        include: { atleta: true },
      },
    },
    orderBy: { dataHora: 'asc' },
  });
}

export async function registrarResultadoPartida(input: LançamentoResultadoInput) {
  // 1. Validar regra de pênaltis
  const valPenaltis = validarRegraPenaltis({
    placarCasa: input.placarCasa,
    placarVisitante: input.placarVisitante,
    houvePenaltis: input.houvePenaltis,
    penaltisCasa: input.penaltisCasa,
    penaltisVisitante: input.penaltisVisitante,
  });

  if (!valPenaltis.valido) {
    throw new Error(valPenaltis.mensagem);
  }

  // 2. Transação atômica completa para salvar placar, gols, cartões e suspensões
  const resultado = await prisma.$transaction(async tx => {
    const partidaAtual = await tx.partida.findUnique({
      where: { id: input.partidaId },
      include: { edicao: true },
    });

    if (!partidaAtual) throw new Error('Partida não encontrada.');

    // Calcular vencedor e pontos
    const pontuacao = calcularPontuacaoPartida({
      id: partidaAtual.id,
      fase: partidaAtual.fase as FasePartida,
      equipeCasaId: partidaAtual.equipeCasaId,
      equipeVisitanteId: partidaAtual.equipeVisitanteId,
      placarCasa: input.placarCasa,
      placarVisitante: input.placarVisitante,
      houvePenaltis: input.houvePenaltis,
      penaltisCasa: input.penaltisCasa,
      penaltisVisitante: input.penaltisVisitante,
      status: 'ENCERRADA',
      dataHora: partidaAtual.dataHora,
    });

    // Limpar gols e cartões anteriores (suporte total a edições e correções)
    await tx.gol.deleteMany({ where: { partidaId: input.partidaId } });
    await tx.cartao.deleteMany({ where: { partidaId: input.partidaId } });

    // Salvar novos gols
    for (const g of input.gols) {
      await tx.gol.create({
        data: {
          partidaId: input.partidaId,
          atletaId: g.atletaId,
          equipeId: g.equipeId,
          minuto: g.minuto,
        },
      });
    }

    // Salvar novos cartões
    const cartoesSalvos = [];
    for (const c of input.cartoes) {
      const cartaoSalvo = await tx.cartao.create({
        data: {
          partidaId: input.partidaId,
          atletaId: c.atletaId,
          equipeId: c.equipeId,
          tipo: c.tipo,
          minuto: c.minuto,
        },
      });
      cartoesSalvos.push(cartaoSalvo);
    }

    // Atualizar partida
    const partidaAtualizada = await tx.partida.update({
      where: { id: input.partidaId },
      data: {
        placarCasa: input.placarCasa,
        placarVisitante: input.placarVisitante,
        houvePenaltis: input.houvePenaltis,
        penaltisCasa: input.penaltisCasa,
        penaltisVisitante: input.penaltisVisitante,
        vencedorId: pontuacao.vencedorId,
        status: 'ENCERRADA',
      },
    });

    // 3. Recalcular e atualizar Suspensões Automáticas por Cartão Vermelho
    const todosCartoesEdicao = await tx.cartao.findMany({
      where: { partida: { edicaoId: partidaAtual.edicaoId } },
    });
    const todasPartidasEdicao = await tx.partida.findMany({
      where: { edicaoId: partidaAtual.edicaoId },
    });

    const suspensoesCalculadas = processarSuspensoesPorCartoes(
      todosCartoesEdicao.map(c => ({
        id: c.id,
        partidaId: c.partidaId,
        atletaId: c.atletaId,
        equipeId: c.equipeId,
        tipo: c.tipo as TipoCartao,
      })),
      todasPartidasEdicao.map(p => ({
        id: p.id,
        fase: p.fase as FasePartida,
        equipeCasaId: p.equipeCasaId,
        equipeVisitanteId: p.equipeVisitanteId,
        status: p.status as StatusPartida,
        dataHora: p.dataHora,
        houvePenaltis: p.houvePenaltis,
      }))
    );

    // Sincronizar suspensões na tabela Suspensao
    await tx.suspensao.deleteMany({
      where: { partidaOrigem: { edicaoId: partidaAtual.edicaoId } },
    });

    for (const s of suspensoesCalculadas) {
      await tx.suspensao.create({
        data: {
          atletaId: s.atletaId,
          cartaoOrigemId: s.cartaoOrigemId,
          partidaOrigemId: s.partidaOrigemId,
          partidaCumprimentoId: s.partidaCumprimentoId,
          status: s.status,
        },
      });
    }

    return partidaAtualizada;
  });

  // 4. Sincronizar e avançar chaveamento do mata-mata automaticamente
  try {
    const { sincronizarMataMata } = await import('./mata-mata-service');
    await sincronizarMataMata();
  } catch (err) {
    console.error('Erro ao sincronizar mata-mata automaticamente:', err);
  }

  return resultado;
}
