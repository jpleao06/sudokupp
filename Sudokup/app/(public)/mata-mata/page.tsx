import { obterChaveamentoMataMata } from '@/services/mata-mata-service';
import { ChaveamentoBracket } from '@/components/bracket/chaveamento-bracket';

export const revalidate = 10;

export default async function MataMataPage() {
  const { quartas, semifinal, final } = await obterChaveamentoMataMata();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white">Chaveamento do Mata-Mata</h1>
        <p className="text-gray-400 text-sm mt-1">
          Quartas de Final, Semifinais e Grande Final do SUDOKUP 4ª Edição.
        </p>
      </div>

      <ChaveamentoBracket quartas={quartas as any} semifinal={semifinal as any} final={final as any} />
    </div>
  );
}
