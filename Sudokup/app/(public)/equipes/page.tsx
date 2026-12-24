import Link from 'next/link';
import { listarEquipesDaEdicao } from '@/services/equipes-service';

export const revalidate = 60;

export default async function EquipesPage() {
  const equipes = await listarEquipesDaEdicao();

  return (
    <div className="space-y-8 pb-8">
      <div className="border-b border-[#60A5FA]/15 pb-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93B4E8]">
          4ª Edição • 2026
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white mt-1 leading-none">
          Equipes participantes
        </h1>
        <p className="text-[#C7D9F4] text-sm mt-2">
          As {equipes.length} equipes que disputaram a 4ª edição em Brasília/DF. Toque em um time para ver o elenco.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {equipes.map(eq => {
          const isCampeao = eq.slug === 'asa-sul-all-stars';
          const isVice = eq.slug === 'mentirinhas-fp';
          const isSemi = eq.slug === 'politeama' || eq.slug === 'adb-b';

          const statusLabel = isCampeao
            ? 'Bicampeão'
            : isVice
              ? 'Vice-campeão'
              : isSemi
                ? 'Semifinalista'
                : null;

          return (
            <Link
              key={eq.id}
              href={`/equipes/${eq.slug}`}
              className={`bg-[#0D1B34] hover:bg-[#13264A] rounded-2xl p-5 transition-colors group flex flex-col justify-between gap-5 border ${
                isCampeao
                  ? 'border-[#60A5FA]/20 border-t-2 border-t-[#FFD60A]'
                  : 'border-[#60A5FA]/15'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 flex items-center justify-center flex-shrink-0">
                  {eq.escudoUrl ? (
                    <img
                      src={eq.escudoUrl}
                      alt={eq.nome}
                      className="w-14 h-14 max-w-full max-h-full object-contain"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-[#0A162C] border border-[#60A5FA]/20 flex items-center justify-center font-bold text-white text-sm">
                      <span>{eq.nomeCurto.substring(0, 2).toUpperCase()}</span>
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  {statusLabel && (
                    <p
                      className={`text-[10px] font-bold uppercase tracking-[0.16em] mb-0.5 ${
                        isCampeao ? 'text-[#FFD60A]' : 'text-[#93B4E8]'
                      }`}
                    >
                      {statusLabel}
                    </p>
                  )}
                  <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-white group-hover:text-[#FFD60A] transition-colors leading-tight truncate">
                    {eq.nome}
                  </h2>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3.5 border-t border-[#60A5FA]/15 text-xs">
                <span className="font-semibold text-[#D7E3F5]">Grupo {eq.grupo}</span>
                <span className="text-[#93B4E8]">{eq.totalAtletas} atletas</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
