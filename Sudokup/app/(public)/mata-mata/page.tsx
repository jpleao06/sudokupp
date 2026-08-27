import { obterChaveamentoMataMata } from '@/services/mata-mata-service';
import { ChaveamentoBracket } from '@/components/bracket/chaveamento-bracket';
import { GitMerge } from 'lucide-react';

export const revalidate = 10;

export default async function MataMataPage() {
  const { quartas, semifinal, final } = await obterChaveamentoMataMata();

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center space-x-2 text-xs font-bold text-[#FFD60A] uppercase tracking-wider mb-1">
          <GitMerge className="w-4 h-4" />
          <span>Fase Eliminatória Oficial • 4ª Edição Concluída</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight-apple">
          Chaveamento do Mata-Mata
        </h1>
        <p className="text-[#86868B] text-sm mt-1">
          Quartas de Final, Semifinais históricas e a Grande Final que consagrou o bicampeonato do Asa Sul All Stars.
        </p>
      </div>

      <ChaveamentoBracket quartas={quartas as any} semifinal={semifinal as any} final={final as any} />
    </div>
  );
}

