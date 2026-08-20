'use server';

import { revalidatePath } from 'next/cache';
import { cadastrarEquipe } from '@/services/equipes-service';
import { Grupo } from '@/lib/sudokup-engine/types';

export async function cadastrarEquipeAction(data: {
  nome: string;
  nomeCurto: string;
  grupo: Grupo;
  escudoUrl?: string;
}) {
  try {
    const res = await cadastrarEquipe(data);
    revalidatePath('/admin/equipes');
    revalidatePath('/equipes');
    revalidatePath('/classificacao');
    return { sucesso: true, resultado: res };
  } catch (error: any) {
    return { sucesso: false, erro: error.message || 'Erro ao cadastrar equipe.' };
  }
}
