import { obterDisciplinaESuspensoes } from '@/services/estatisticas-service';
import { TabelaDisciplina } from '@/components/disciplina/tabela-disciplina';

export const revalidate = 10;

export default async function DisciplinaPage() {
  const { suspensoes, cartoes } = await obterDisciplinaESuspensoes();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white">Disciplina & Suspensões</h1>
        <p className="text-gray-400 text-sm mt-1">
          Acompanhe atletas suspensos e cartões aplicados na 4ª Edição do SUDOKUP.
        </p>
      </div>

      <TabelaDisciplina suspensoes={suspensoes} cartoes={cartoes} />
    </div>
  );
}
