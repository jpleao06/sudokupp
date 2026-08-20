import { listarEquipesDaEdicao } from '@/services/equipes-service';
import Link from 'next/link';
import { Users } from 'lucide-react';

export const revalidate = 10;

export default async function EquipesPage() {
  const equipes = await listarEquipesDaEdicao();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight-apple">Equipes</h1>
        <p className="text-[#86868B] text-sm mt-1">
          As 16 equipes que disputam o SUDOKUP 4ª Edição em Brasília.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {equipes.map(eq => (
          <Link
            key={eq.id}
            href={`/equipes/${eq.slug}`}
            className="bg-[#121215]/90 hover:bg-[#18181D] border border-white/[0.08] hover:border-white/[0.18] rounded-3xl p-6 transition-all duration-200 group flex flex-col items-center text-center space-y-4 shadow-lg shadow-black/40"
          >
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
              <h3 className="font-bold text-white text-base tracking-tight-apple group-hover:text-[#0A84FF] transition-colors">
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
        ))}
      </div>
    </div>
  );
}
