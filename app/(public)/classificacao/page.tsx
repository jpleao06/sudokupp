import { TabelaClassificacao } from '@/components/classificacao/tabela-classificacao';
import { CLASSIFICACAO_OFICIAL_4A_EDICAO } from '@/lib/dados-4a-edicao';

export const revalidate = 60;

export default function ClassificacaoPage() {
  return (
    <div className="space-y-8 pb-8">
      <div className="border-b border-[#60A5FA]/15 pb-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93B4E8]">
          4ª Edição • 2026
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white mt-1 leading-none">
          Classificação dos grupos
        </h1>
        <p className="text-[#C7D9F4] text-sm mt-2">
          Desempenho oficial das 15 equipes nos Grupos A, B, C e D.
        </p>
      </div>

      <TabelaClassificacao grupos={CLASSIFICACAO_OFICIAL_4A_EDICAO} />
    </div>
  );
}
