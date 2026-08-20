import { prisma } from '@/lib/prisma/client';
import { calcularClassificacaoGrupo, EquipeBase } from '@/lib/sudokup-engine/classificacao';
import { ArtilheiroStats, DadosPartidaEngine, Grupo, FasePartida, StatusPartida } from '@/lib/sudokup-engine/types';

export async function obterClassificacaoGrupos(edicaoId?: string) {
  const edicaoAtiva = edicaoId
    ? await prisma.edicao.findUnique({ where: { id: edicaoId } })
    : await prisma.edicao.findFirst({ where: { ativa: true } });

  if (!edicaoAtiva) return { A: [], B: [], C: [], D: [] };

  const participacoes = await prisma.participacaoEquipe.findMany({
    where: { edicaoId: edicaoAtiva.id },
    include: { equipe: true },
  });

  const partidasGrupos = await prisma.partida.findMany({
    where: { edicaoId: edicaoAtiva.id, fase: 'GRUPOS' },
  });

  const grupos: Grupo[] = ['A', 'B', 'C', 'D'];
  const resultado: Record<Grupo, ReturnType<typeof calcularClassificacaoGrupo>> = {
    A: [],
    B: [],
    C: [],
    D: [],
  };

  for (const g of grupos) {
    const participacoesDoGrupo = participacoes.filter(p => p.grupo === g);
    const equipesBase: EquipeBase[] = participacoesDoGrupo.map(p => ({
      id: p.equipe.id,
      nome: p.equipe.nome,
      nomeCurto: p.equipe.nomeCurto,
      slug: p.equipe.slug,
      escudoUrl: p.equipe.escudoUrl,
      grupo: g,
    }));

    const partidasDoGrupo: DadosPartidaEngine[] = partidasGrupos
      .filter(p => p.grupo === g)
      .map(p => ({
        id: p.id,
        fase: p.fase as FasePartida,
        grupo: p.grupo as Grupo,
        equipeCasaId: p.equipeCasaId,
        equipeVisitanteId: p.equipeVisitanteId,
        placarCasa: p.placarCasa,
        placarVisitante: p.placarVisitante,
        houvePenaltis: p.houvePenaltis,
        penaltisCasa: p.penaltisCasa,
        penaltisVisitante: p.penaltisVisitante,
        vencedorId: p.vencedorId,
        status: p.status as StatusPartida,
        dataHora: p.dataHora,
      }));

    resultado[g] = calcularClassificacaoGrupo(equipesBase, partidasDoGrupo);
  }

  return resultado;
}

export async function obterRankingArtilharia(edicaoId?: string): Promise<ArtilheiroStats[]> {
  const edicaoAtiva = edicaoId
    ? await prisma.edicao.findUnique({ where: { id: edicaoId } })
    : await prisma.edicao.findFirst({ where: { ativa: true } });

  if (!edicaoAtiva) return [];

  // Agrupar gols por atleta na edição
  const golsAgrupados = await prisma.gol.groupBy({
    by: ['atletaId', 'equipeId'],
    where: {
      partida: { edicaoId: edicaoAtiva.id },
    },
    _count: {
      id: true,
    },
    orderBy: {
      _count: {
        id: 'desc',
      },
    },
  });

  const artilheiros: ArtilheiroStats[] = [];

  for (const item of golsAgrupados) {
    const atleta = await prisma.atleta.findUnique({
      where: { id: item.atletaId },
    });
    const equipe = await prisma.equipe.findUnique({
      where: { id: item.equipeId },
    });

    if (atleta && equipe) {
      artilheiros.push({
        atletaId: atleta.id,
        nomeAtleta: atleta.nome,
        numeroCamisa: atleta.numeroCamisa,
        equipeId: equipe.id,
        nomeEquipe: equipe.nomeCurto,
        escudoUrl: equipe.escudoUrl,
        gols: item._count.id,
      });
    }
  }

  // Ordenar por gols (decrescente) e nome alfabético em caso de empate
  return artilheiros.sort((a, b) => {
    if (b.gols !== a.gols) return b.gols - a.gols;
    return a.nomeAtleta.localeCompare(b.nomeAtleta);
  });
}

export async function obterDisciplinaESuspensoes(edicaoId?: string) {
  const edicaoAtiva = edicaoId
    ? await prisma.edicao.findUnique({ where: { id: edicaoId } })
    : await prisma.edicao.findFirst({ where: { ativa: true } });

  if (!edicaoAtiva) return { suspensoes: [], cartoes: [] };

  const suspensoes = await prisma.suspensao.findMany({
    where: {
      status: 'PENDENTE',
      partidaOrigem: { edicaoId: edicaoAtiva.id },
    },
    include: {
      atleta: true,
      cartaoOrigem: {
        include: { equipe: true },
      },
      partidaCumprimento: {
        include: {
          equipeCasa: true,
          equipeVisitante: true,
        },
      },
    },
  });

  const cartoes = await prisma.cartao.findMany({
    where: {
      partida: { edicaoId: edicaoAtiva.id },
    },
    include: {
      atleta: true,
      equipe: true,
      partida: true,
    },
    orderBy: { criadoEm: 'desc' },
  });

  return { suspensoes, cartoes };
}
