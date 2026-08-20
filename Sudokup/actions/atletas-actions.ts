'use server';

import { revalidatePath } from 'next/cache';
import { cadastrarAtleta, excluirAtleta } from '@/services/atletas-service';

export async function cadastrarAtletaAction(data: {
  participacaoId: string;
  nome: string;
  numeroCamisa?: number;
}) {
  try {
    const atleta = await cadastrarAtleta(data);
    revalidatePath('/admin/atletas');
    revalidatePath('/equipes');
    return { sucesso: true, atleta };
  } catch (error: any) {
    return { sucesso: false, erro: error.message || 'Erro ao cadastrar atleta.' };
  }
}

export async function excluirAtletaAction(atletaId: string) {
  try {
    await excluirAtleta(atletaId);
    revalidatePath('/admin/atletas');
    revalidatePath('/equipes');
    return { sucesso: true };
  } catch (error: any) {
    return { sucesso: false, erro: error.message || 'Erro ao excluir atleta.' };
  }
}
