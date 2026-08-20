import { prisma } from '@/lib/prisma/client';
import { MAX_ATLETAS_POR_EQUIPE, validarLimiteAtletas } from '@/lib/sudokup-engine/validacoes';

export async function cadastrarAtleta(data: {
  participacaoId: string;
  nome: string;
  numeroCamisa?: number;
}) {
  return await prisma.$transaction(async tx => {
    // Contagem dentro da transação para evitar condições de corrida (race conditions)
    const totalAtletasAtuais = await tx.atleta.count({
      where: { participacaoId: data.participacaoId, ativo: true },
    });

    const val = validarLimiteAtletas(totalAtletasAtuais);
    if (!val.valido) {
      throw new Error(val.mensagem);
    }

    return await tx.atleta.create({
      data: {
        participacaoId: data.participacaoId,
        nome: data.nome,
        numeroCamisa: data.numeroCamisa,
        ativo: true,
      },
    });
  });
}

export async function listarAtletasDaParticipacao(participacaoId: string) {
  return await prisma.atleta.findMany({
    where: { participacaoId },
    orderBy: { numeroCamisa: 'asc' },
  });
}

export async function excluirAtleta(atletaId: string) {
  return await prisma.atleta.delete({
    where: { id: atletaId },
  });
}
