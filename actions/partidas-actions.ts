'use me';
'use server';

import { revalidatePath } from 'next/cache';
import { registrarResultadoPartida, LançamentoResultadoInput } from '@/services/partidas-service';
import { sincronizarMataMata } from '@/services/mata-mata-service';
import { prisma } from '@/lib/prisma/client';

export async function salvarResultadoAction(input: LançamentoResultadoInput) {
  try {
    const partidaAtualizada = await registrarResultadoPartida(input);
    await sincronizarMataMata(partidaAtualizada.edicaoId);

    revalidatePath('/');
    revalidatePath('/jogos');
    revalidatePath('/classificacao');
    revalidatePath('/artilharia');
    revalidatePath('/disciplina');
    revalidatePath('/mata-mata');
    revalidatePath('/admin');
    revalidatePath(`/admin/partidas/${input.partidaId}/resultado`);

    return { sucesso: true, partida: partidaAtualizada };
  } catch (error: any) {
    return { sucesso: false, erro: error.message || 'Erro ao registrar resultado da partida.' };
  }
}

export async function importarPartidasCSVAction(linhasCSV: Array<{
  data: string;
  horario: string;
  fase: string;
  grupo?: string;
  equipeCasa: string;
  equipeVisitante: string;
  local?: string;
}>) {
  try {
    const edicaoAtiva = await prisma.edicao.findFirst({ where: { ativa: true } });
    if (!edicaoAtiva) throw new Error('Nenhuma edição ativa encontrada.');

    const equipes = await prisma.equipe.findMany();
    const equipesMap = new Map(equipes.map(e => [e.nome.toLowerCase().trim(), e.id]));

    let importadas = 0;
    const erros: string[] = [];

    for (let index = 0; index < linhasCSV.length; index++) {
      const linha = linhasCSV[index];
      const casaId = equipesMap.get(linha.equipeCasa.toLowerCase().trim());
      const visitanteId = equipesMap.get(linha.equipeVisitante.toLowerCase().trim());

      if (!casaId) {
        erros.push(`Linha ${index + 1}: Equipe mandante "${linha.equipeCasa}" não encontrada.`);
        continue;
      }
      if (!visitanteId) {
        erros.push(`Linha ${index + 1}: Equipe visitante "${linha.equipeVisitante}" não encontrada.`);
        continue;
      }

      const dataHoraStr = `${linha.data}T${linha.horario}:00Z`;
      const dataHora = new Date(dataHoraStr);

      await prisma.partida.create({
        data: {
          edicaoId: edicaoAtiva.id,
          fase: linha.fase as any,
          grupo: linha.grupo as any,
          equipeCasaId: casaId,
          equipeVisitanteId: visitanteId,
          local: linha.local || 'Ginásio Principal de Brasília/DF',
          dataHora,
          status: 'AGENDADA',
        },
      });

      importadas++;
    }

    revalidatePath('/admin/partidas');
    revalidatePath('/jogos');

    return { sucesso: true, importadas, erros };
  } catch (error: any) {
    return { sucesso: false, erro: error.message || 'Erro ao importar partidas.' };
  }
}
