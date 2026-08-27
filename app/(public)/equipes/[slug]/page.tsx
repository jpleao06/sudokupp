import { obterEquipePorSlug } from '@/services/equipes-service';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Users, Trophy, Star, Medal, Award } from 'lucide-react';

export const revalidate = 10;

export default async function DetalheEquipePage({ params }: { params: { slug: string } }) {
  const dados = await obterEquipePorSlug(params.slug);

  if (!dados) {
    notFound();
  }

  const { equipe, atletas, grupo } = dados;

  const isCampeao = equipe.slug === 'asa-sul-all-stars';
  const isVice = equipe.slug === 'mentirinhas-fp';
  const isSemi = equipe.slug === 'politeama';

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <Link href="/equipes" className="inline-flex items-center space-x-1.5 text-[#86868B] hover:text-white text-xs font-semibold">
        <ArrowLeft className="w-4 h-4" />
        <span>Lista de Equipes</span>
      </Link>

      {/* Header Equipe */}
      <div className={`bg-[#121215]/90 rounded-3xl p-8 flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 shadow-2xl relative overflow-hidden ${
        isCampeao ? 'border-2 border-[#FFD60A]/40 shadow-yellow-500/10' : 'border border-white/[0.08]'
      }`}>
        <div className="w-24 h-24 flex items-center justify-center font-bold text-white text-2xl flex-shrink-0">
          {equipe.escudoUrl ? (
            <img src={equipe.escudoUrl} alt={equipe.nome} className="w-24 h-24 max-w-full max-h-full object-contain drop-shadow-xl" />
          ) : (
            <div className="w-20 h-20 rounded-3xl bg-white/[0.06] border border-white/[0.1] flex items-center justify-center shadow-md">
              <span>{equipe.nomeCurto.substring(0, 2).toUpperCase()}</span>
            </div>
          )}
        </div>

        <div className="text-center sm:text-left space-y-2 flex-1">
          {isCampeao && (
            <div className="inline-flex items-center space-x-1.5 bg-[#FFD60A]/15 border border-[#FFD60A]/40 text-[#FFD60A] text-xs font-black px-3 py-1 rounded-full shadow-md">
              <Star className="w-3.5 h-3.5 fill-[#FFD60A]" />
              <Star className="w-3.5 h-3.5 fill-[#FFD60A]" />
              <span>GRANDE BICAMPEÃO DO SUDOKUP (EDIÇÃO 3 & 4)</span>
            </div>
          )}

          {isVice && (
            <div className="inline-flex items-center space-x-1.5 bg-white/10 border border-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
              <Award className="w-3.5 h-3.5 text-white" />
              <span>VICE-CAMPEÃO DA 4ª EDIÇÃO 🥈</span>
            </div>
          )}

          {isSemi && (
            <div className="inline-flex items-center space-x-1.5 bg-[#0A84FF]/15 border border-[#0A84FF]/30 text-[#0A84FF] text-xs font-bold px-3 py-1 rounded-full">
              <Medal className="w-3.5 h-3.5 text-[#0A84FF]" />
              <span>SEMIFINALISTA • DESTAQUE NOS PÊNALTIS 🥉</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight-apple">{equipe.nome}</h1>
            <span className="bg-white/[0.08] text-white font-semibold text-xs px-3 py-1 rounded-full border border-white/[0.1]">
              Grupo {grupo}
            </span>
          </div>
          <p className="text-xs text-[#86868B] font-medium">{equipe.nomeCurto} • SUDOKUP 4ª Edição</p>
        </div>
      </div>

      {/* Elenco de Atletas */}
      <div className="bg-[#121215]/80 border border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
          <h2 className="text-lg font-bold text-white tracking-tight-apple flex items-center space-x-2">
            <Users className="w-5 h-5 text-[#0A84FF]" />
            <span>Elenco Inscrito ({atletas.length}/12 Atletas)</span>
          </h2>
        </div>

        {atletas.length === 0 ? (
          <p className="text-xs text-[#86868B] text-center py-4">Nenhum atleta cadastrado nesta equipe ainda.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {atletas.map(a => (
              <div key={a.id} className="bg-white/[0.02] border border-white/[0.04] rounded-2xl p-3.5 flex items-center space-x-3">
                <div className="w-7 h-7 rounded-xl bg-white/[0.06] text-[#A1A1A6] font-bold text-xs flex items-center justify-center">
                  #{a.numeroCamisa || '-'}
                </div>
                <span className="font-semibold text-white text-sm tracking-tight-apple truncate">{a.nome}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

