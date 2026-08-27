import { listarEquipesDaEdicao } from '@/services/equipes-service';
import Link from 'next/link';
import { Users, Trophy, Star, Medal } from 'lucide-react';

export const revalidate = 10;

export default async function EquipesPage() {
  const equipes = await listarEquipesDaEdicao();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight-apple">Equipes Oficiais</h1>
        <p className="text-[#86868B] text-sm mt-1">
          As 15 equipes que disputaram o SUDOKUP 4ª Edição em Brasília.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {equipes.map(eq => {
          const isCampeao = eq.slug === 'asa-sul-all-stars';
          const isVice = eq.slug === 'mentirinhas-fp';
          const isSemi = eq.slug === 'politeama';

          return (
            <Link
              key={eq.id}
              href={`/equipes/${eq.slug}`}
              className={`bg-[#121215]/90 hover:bg-[#18181D] rounded-3xl p-6 transition-all duration-200 group flex flex-col items-center text-center space-y-4 shadow-lg shadow-black/40 relative overflow-hidden ${
                isCampeao
                  ? 'border-2 border-[#FFD60A]/40 shadow-yellow-500/10 hover:border-[#FFD60A]/70'
                  : 'border border-white/[0.08] hover:border-white/[0.18]'
              }`}
            >
              {isCampeao && (
                <div className="absolute top-3 right-3 bg-[#FFD60A] text-black text-[9px] font-black px-2 py-0.5 rounded-full flex items-center space-x-0.5 shadow-md">
                  <Star className="w-2.5 h-2.5 fill-black text-black" />
                  <span>BICAMPEÃO</span>
                </div>
              )}

              {isVice && (
                <div className="absolute top-3 right-3 bg-white/10 text-white text-[9px] font-bold px-2 py-0.5 rounded-full border border-white/20">
                  <span>VICE-CAMPEÃO 🥈</span>
                </div>
              )}

              {isSemi && (
                <div className="absolute top-3 right-3 bg-[#0A84FF]/15 text-[#0A84FF] text-[9px] font-bold px-2 py-0.5 rounded-full border border-[#0A84FF]/30">
                  <span>SEMIFINALISTA 🥉</span>
                </div>
              )}

              <div className="w-20 h-20 flex items-center justify-center font-bold text-white text-lg group-hover:scale-105 transition-transform duration-200">
                {eq.escudoUrl ? (
                  <img src={eq.escudoUrl} alt={eq.nome} className="w-18 h-18 max-w-full max-h-full object-contain drop-shadow-md" />
                ) : (
                  <div className="w-16 h-16 rounded-3xl bg-white/[0.06] border border-white/[0.1] flex items-center justify-center">
                    <span>{eq.nomeCurto.substring(0, 2).toUpperCase()}</span>
                  </div>
                )}
              </div>

              <div>
                <h3 className={`font-bold text-base tracking-tight-apple transition-colors ${
                  isCampeao ? 'text-[#FFD60A]' : 'text-white group-hover:text-[#0A84FF]'
                }`}>
                  {eq.nome}
                </h3>
              </div>

              <div className="flex items-center justify-between w-full pt-4 border-t border-white/[0.06] text-xs">
                <span className="bg-white/[0.06] text-white font-semibold px-2.5 py-0.5 rounded-full border border-white/[0.08]">
                  Grupo {eq.grupo}
                </span>
                <span className="text-[#86868B] font-medium flex items-center space-x-1">
                  <Users className="w-3.5 h-3.5" />
                  <span>{eq.totalAtletas} Atletas</span>
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

