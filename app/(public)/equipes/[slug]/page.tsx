import { obterEquipePorSlug } from '@/services/equipes-service';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const revalidate = 60;

export default async function DetalheEquipePage({ params }: { params: { slug: string } }) {
  const dados = await obterEquipePorSlug(params.slug);

  if (!dados) {
    notFound();
  }

  const { equipe, atletas, grupo } = dados;

  const isCampeao = equipe.slug === 'asa-sul-all-stars';
  const isVice = equipe.slug === 'mentirinhas-fp';
  const isSemi = equipe.slug === 'politeama' || equipe.slug === 'adb-b';

  const statusLabel = isCampeao
    ? 'Bicampeão • 3ª e 4ª Edições (2026)'
    : isVice
      ? 'Vice-campeão da 4ª Edição'
      : isSemi
        ? 'Semifinalista da 4ª Edição'
        : null;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-8">
      <Link
        href="/4a-edicao#equipes"
        className="inline-flex items-center gap-1.5 text-[#93B4E8] hover:text-white text-xs font-semibold transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Voltar para a 4ª edição</span>
      </Link>

      {/* Cabeçalho da Equipe */}
      <div
        className={`bg-[#0D1B34] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-5 sm:gap-6 border ${
          isCampeao
            ? 'border-[#60A5FA]/20 border-t-2 border-t-[#FFD60A]'
            : 'border-[#60A5FA]/15'
        }`}
      >
        <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center flex-shrink-0">
          {equipe.escudoUrl ? (
            <img
              src={equipe.escudoUrl}
              alt={equipe.nome}
              className="w-20 h-20 sm:w-24 sm:h-24 max-w-full max-h-full object-contain"
            />
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-[#0A162C] border border-[#60A5FA]/20 flex items-center justify-center font-bold text-white text-2xl">
              <span>{equipe.nomeCurto.substring(0, 2).toUpperCase()}</span>
            </div>
          )}
        </div>

        <div className="text-center sm:text-left space-y-1.5 flex-1">
          {statusLabel && (
            <p
              className={`text-[11px] font-bold uppercase tracking-[0.18em] ${
                isCampeao ? 'text-[#FFD60A]' : 'text-[#93B4E8]'
              }`}
            >
              {statusLabel}
            </p>
          )}
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white leading-none">
            {equipe.nome}
          </h1>
          <p className="text-xs sm:text-sm text-[#C7D9F4]">
            Grupo {grupo} • SUDOKUP 4ª Edição
          </p>
        </div>
      </div>

      {/* Elenco */}
      <div className="bg-[#0D1B34] border border-[#60A5FA]/15 rounded-2xl p-5 sm:p-8 space-y-5">
        <div className="flex items-center justify-between border-b border-[#60A5FA]/15 pb-3">
          <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-white">
            Elenco
          </h2>
          <span className="text-xs font-semibold text-[#93B4E8]">
            {atletas.length} atletas
          </span>
        </div>

        {atletas.length === 0 ? (
          <p className="text-xs text-[#93B4E8] text-center py-4">
            Nenhum atleta cadastrado nesta equipe.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {atletas.map(a => (
              <div
                key={a.id}
                className="bg-[#0A162C] border border-[#60A5FA]/10 rounded-xl px-4 py-3 flex items-center gap-3"
              >
                <span className="font-display text-base font-bold text-[#93B4E8] tabular-nums w-7 shrink-0">
                  #{a.numeroCamisa || '-'}
                </span>
                <span className="font-medium text-white text-sm leading-snug">
                  {a.nome}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
