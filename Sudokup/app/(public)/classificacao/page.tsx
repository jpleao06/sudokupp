import { obterClassificacaoGrupos } from '@/services/estatisticas-service';
import { TabelaClassificacao } from '@/components/classificacao/tabela-classificacao';

export const revalidate = 10;

export default async function ClassificacaoPage() {
  const grupos = await obterClassificacaoGrupos();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white">Tabela de Classificação dos Grupos</h1>
        <p className="text-gray-400 text-sm mt-1">
          Confira o desempenho das 16 equipes divididas nos Grupos A, B, C e D.
        </p>
      </div>

      <TabelaClassificacao grupos={grupos} />
    </div>
  );
}
