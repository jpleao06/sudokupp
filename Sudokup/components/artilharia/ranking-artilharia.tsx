import { ArtilheiroStats } from '@/lib/sudokup-engine/types';
import { Flame, Medal } from 'lucide-react';

interface Props {
  artilheiros: ArtilheiroStats[];
}

export function RankingArtilharia({ artilheiros }: Props) {
  if (artilheiros.length === 0) {
    return (
      <div className="bg-[#121215]/80 border border-white/[0.08] rounded-3xl p-12 text-center">
        <Flame className="w-8 h-8 text-[#86868B] mx-auto mb-3" />
        <h3 className="text-white font-semibold text-base">Nenhum gol registrado</h3>
        <p className="text-[#86868B] text-xs mt-1">Os gols marcados durante as partidas aparecerão aqui.</p>
      </div>
    );
  }

  const top3 = artilheiros.slice(0, 3);
  const restantes = artilheiros.slice(3);

  return (
    <div className="space-y-6">
      {/* Top 3 Apple Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {top3.map((item, index) => {
          const coresPodio = [
            'border-[#FFD60A]/30 bg-[#FFD60A]/[0.03]',
            'border-white/20 bg-white/[0.03]',
            'border-[#FF9F0A]/30 bg-[#FF9F0A]/[0.03]',
          ];

          return (
            <div
              key={item.atletaId}
              className={`border rounded-3xl p-6 relative overflow-hidden backdrop-blur-md flex flex-col justify-between shadow-xl ${coresPodio[index]}`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-bold text-xs text-[#86868B]">#{index + 1} Artilheiro</span>
                <span className="text-base">{index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}</span>
              </div>

              <div className="space-y-3 my-2">
                <div className="w-10 h-10 rounded-2xl bg-white/[0.06] border border-white/[0.1] flex items-center justify-center font-bold text-white text-xs">
                  {item.escudoUrl ? (
                    <img src={item.escudoUrl} alt={item.nomeEquipe} className="w-8 h-8 object-contain" />
                  ) : (
                    <span>{item.nomeEquipe.substring(0, 2).toUpperCase()}</span>
                  )}
                </div>

                <div>
                  <h3 className="font-bold text-white text-lg tracking-tight-apple">{item.nomeAtleta}</h3>
                  <p className="text-xs text-[#86868B] font-medium">{item.nomeEquipe} {item.numeroCamisa ? `• #${item.numeroCamisa}` : ''}</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-baseline justify-between">
                <span className="text-xs text-[#86868B] font-medium">Gols marcados</span>
                <span className="text-3xl font-extrabold text-white tracking-tight-apple">
                  {item.gols} <span className="text-xs text-[#86868B] font-normal">gols</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lista do 4º em diante */}
      {restantes.length > 0 && (
        <div className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl overflow-hidden shadow-lg">
          <div className="px-6 py-4 border-b border-white/[0.06]">
            <h4 className="font-semibold text-white text-sm">Classificação Geral</h4>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {restantes.map((item, idx) => (
              <div key={item.atletaId} className="px-6 py-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center space-x-3">
                  <span className="w-6 text-center font-semibold text-[#86868B] text-xs">{idx + 4}º</span>
                  <div className="w-7 h-7 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center font-bold text-white text-[10px]">
                    {item.escudoUrl ? (
                      <img src={item.escudoUrl} alt={item.nomeEquipe} className="w-5 h-5 object-contain" />
                    ) : (
                      <span>{item.nomeEquipe.substring(0, 2).toUpperCase()}</span>
                    )}
                  </div>
                  <div>
                    <span className="font-semibold text-white text-sm block tracking-tight-apple">{item.nomeAtleta}</span>
                    <span className="text-xs text-[#86868B]">{item.nomeEquipe}</span>
                  </div>
                </div>
                <div className="font-bold text-white text-sm tracking-tight-apple">
                  {item.gols} <span className="text-xs text-[#86868B] font-normal">gols</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
