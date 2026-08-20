import { prisma } from '@/lib/prisma/client';
import { Grupo } from '@/lib/sudokup-engine/types';
import { validarParticipacaoEquipesNoGrupo } from '@/lib/sudokup-engine/validacoes';

export async function listarEquipesDaEdicao(edicaoId?: string) {
  const edicaoAtiva = edicaoId
    ? await prisma.edicao.findUnique({ where: { id: edicaoId } })
    : await prisma.edicao.findFirst({ where: { ativa: true } });

  if (!edicaoAtiva) return [];

  const participacoes = await prisma.participacaoEquipe.findMany({
    where: { edicaoId: edicaoAtiva.id },
    include: {
      equipe: true,
      atletas: {
        where: { ativo: true },
      },
    },
    orderBy: { grupo: 'asc' },
  });

  return participacoes.map(p => ({
    id: p.equipe.id,
    participacaoId: p.id,
    nome: p.equipe.nome,
    nomeCurto: p.equipe.nomeCurto,
    slug: p.equipe.slug,
    escudoUrl: p.equipe.escudoUrl,
    grupo: p.grupo as Grupo,
    totalAtletas: p.atletas.length,
  }));
}

export async function obterEquipePorSlug(slug: string, edicaoId?: string) {
  const equipe = await prisma.equipe.findUnique({
    where: { slug },
    include: {
      participacoes: {
        include: {
          edicao: true,
          atletas: {
            orderBy: { numeroCamisa: 'asc' },
          },
        },
      },
    },
  });

  if (!equipe) return null;

  const participacao = edicaoId
    ? equipe.participacoes.find(p => p.edicaoId === edicaoId)
    : equipe.participacoes.find(p => p.edicao.ativa) || equipe.participacoes[0];

  if (!participacao) return null;

  return {
    equipe,
    participacao,
    atletas: participacao.atletas,
    grupo: participacao.grupo as Grupo,
    edicao: participacao.edicao,
  };
}

export async function cadastrarEquipe(data: {
  nome: string;
  nomeCurto: string;
  grupo: Grupo;
  escudoUrl?: string;
  edicaoId?: string;
}) {
  const edicaoAtiva = data.edicaoId
    ? await prisma.edicao.findUnique({ where: { id: data.edicaoId } })
    : await prisma.edicao.findFirst({ where: { ativa: true } });

  if (!edicaoAtiva) throw new Error('Nenhuma edição ativa encontrada.');

  // Validar limite de 4 equipes por grupo
  const totalNoGrupo = await prisma.participacaoEquipe.count({
    where: { edicaoId: edicaoAtiva.id, grupo: data.grupo },
  });

  const valGrupo = validarParticipacaoEquipesNoGrupo(totalNoGrupo);
  if (!valGrupo.valido) throw new Error(valGrupo.mensagem);

  const slug = data.nome
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

  return await prisma.$transaction(async tx => {
    const equipe = await tx.equipe.create({
      data: {
        nome: data.nome,
        nomeCurto: data.nomeCurto,
        slug,
        escudoUrl: data.escudoUrl,
      },
    });

    const participacao = await tx.participacaoEquipe.create({
      data: {
        edicaoId: edicaoAtiva.id,
        equipeId: equipe.id,
        grupo: data.grupo,
      },
    });

    return { equipe, participacao };
  });
}
