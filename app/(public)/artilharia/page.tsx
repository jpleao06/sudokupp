import { obterRankingArtilharia } from '@/services/estatisticas-service';
import { RankingArtilharia } from '@/components/artilharia/ranking-artilharia';

export const revalidate = 10;

export default async function ArtilhariaPage() {
  const artilheiros = await obterRankingArtilharia();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white">Ranking de Artilharia</h1>
        <p className="text-gray-400 text-sm mt-1">
          Gols marcados durante o tempo regulamentar no SUDOKUP 4ª Edição.
        </p>
      </div>

      <RankingArtilharia artilheiros={artilheiros} />
    </div>
  );
}
