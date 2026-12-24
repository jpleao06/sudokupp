import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { TabelaClassificacao } from '@/components/classificacao/tabela-classificacao';
import {
  CLASSIFICACAO_OFICIAL_4A_EDICAO,
  ARTILHEIROS_OFICIAIS_4A_EDICAO,
} from '@/lib/dados-4a-edicao';
import { listarEquipesDaEdicao } from '@/services/equipes-service';

export const metadata = {
  title: 'Resumo da 4ª Edição — SUDOKUP',
  description:
    'Classificação oficial dos grupos, artilheiros, final e equipes da 4ª edição do SUDOKUP em Brasília/DF.',
};

export const revalidate = 60;

export default async function QuartaEdicaoPage() {
  const equipes = await listarEquipesDaEdicao();
  const totalEquipes = equipes.length || 15;
  const totalAtletas = equipes.reduce((acc, eq) => acc + eq.totalAtletas, 0);

  return (
    <div className="space-y-12 sm:space-y-16 pb-8">
      {/* Cabeçalho + atalhos internos */}
      <div className="space-y-5 border-b border-[#60A5FA]/15 pb-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93B4E8]">
            Temporada 2026 • Brasília/DF
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white mt-1 leading-none">
            Resumo da 4ª edição
          </h1>
          <p className="text-sm text-[#C7D9F4] mt-2 max-w-2xl">
            Fase final, classificação oficial dos grupos, artilharia e todas as equipes participantes.
          </p>
        </div>

        <nav
          aria-label="Atalhos da 4ª edição"
          className="flex flex-wrap items-center gap-2"
        >
          <a
            href="#fase-final"
            className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#0D1B34] hover:bg-[#13264A] text-[#D7E3F5] border border-[#60A5FA]/15 transition-colors"
          >
            Fase final
          </a>
          <a
            href="#classificacao"
            className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#0D1B34] hover:bg-[#13264A] text-[#D7E3F5] border border-[#60A5FA]/15 transition-colors"
          >
            Classificação
          </a>
          <a
            href="#artilharia"
            className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#0D1B34] hover:bg-[#13264A] text-[#D7E3F5] border border-[#60A5FA]/15 transition-colors"
          >
            Artilharia
          </a>
          <a
            href="#equipes"
            className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#0D1B34] hover:bg-[#13264A] text-[#D7E3F5] border border-[#60A5FA]/15 transition-colors"
          >
            Equipes ({totalEquipes})
          </a>
        </nav>
      </div>

      {/* Decisão + Semifinais em bloco compacto */}
      <section id="fase-final" aria-labelledby="titulo-decisao" className="scroll-mt-20 space-y-4">
        <h2
          id="titulo-decisao"
          className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFD60A]"
        >
          Fase final
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Grande Final */}
          <div className="lg:col-span-7 bg-[#0D1B34] border border-[#60A5FA]/20 border-t-2 border-t-[#FFD60A] rounded-2xl p-5 sm:p-7 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFD60A]">
                Final
              </span>
              <span className="text-xs text-[#93B4E8]">Quadra Poliesportiva SQSW 101</span>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-5 py-1">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="relative w-12 h-12 sm:w-14 sm:h-14">
                  <Image
                    src="/escudos/asa-sul-all-stars.png"
                    alt="Asa Sul All Stars"
                    fill
                    sizes="56px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-bold text-white leading-tight">
                    Asa Sul All Stars
                  </p>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFD60A] mt-0.5">
                    Campeão
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 font-display text-5xl sm:text-6xl font-extrabold tabular-nums text-white leading-none">
                <span>3</span>
                <span className="text-2xl text-[#60A5FA]/50">×</span>
                <span className="text-[#93B4E8]">1</span>
              </div>

              <div className="flex flex-col items-center text-center gap-2">
                <div className="relative w-12 h-12 sm:w-14 sm:h-14">
                  <Image
                    src="/escudos/mentirinhas-fp.png"
                    alt="Mentirinhas FP"
                    fill
                    sizes="56px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-semibold text-[#D7E3F5] leading-tight">
                    Mentirinhas FP
                  </p>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93B4E8] mt-0.5">
                    Vice
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Semifinais */}
          <div className="lg:col-span-5 bg-[#0D1B34] border border-[#60A5FA]/15 rounded-2xl p-5 sm:p-7 flex flex-col justify-between">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#93B4E8]">
              Semifinais
            </span>

            <div className="divide-y divide-[#60A5FA]/15 my-3">
              <div className="py-3.5 flex items-center justify-between gap-3">
                <div className="text-sm font-semibold text-white">
                  <span>Asa Sul All Stars</span>
                  <span className="text-[#93B4E8] font-normal"> × ADB B</span>
                </div>
                <span className="font-display text-2xl font-extrabold tabular-nums text-white shrink-0">
                  10 × 3
                </span>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-3">
                <div className="text-sm font-semibold text-white">
                  <span>Politeama</span>
                  <span className="text-[#93B4E8] font-normal"> × Mentirinhas FP</span>
                  <span className="block text-[11px] font-medium text-[#93B4E8] mt-0.5">
                    Mentirinhas venceu nos pênaltis (3 × 2)
                  </span>
                </div>
                <span className="font-display text-2xl font-extrabold tabular-nums text-white shrink-0">
                  3 × 3
                </span>
              </div>
            </div>

            <p className="text-xs text-[#93B4E8] border-t border-[#60A5FA]/15 pt-3">
              Asa Sul All Stars confirmou o bicampeonato consecutivo em 2026.
            </p>
          </div>
        </div>
      </section>

      {/* Classificação dos Grupos */}
      <section id="classificacao" aria-labelledby="titulo-classificacao" className="scroll-mt-20 space-y-5">
        <div className="border-b border-[#60A5FA]/15 pb-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93B4E8]">
            Fase de grupos
          </p>
          <h2
            id="titulo-classificacao"
            className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mt-1 leading-none"
          >
            Classificação
          </h2>
        </div>

        <TabelaClassificacao grupos={CLASSIFICACAO_OFICIAL_4A_EDICAO} />
      </section>

      {/* Artilharia */}
      <section id="artilharia" aria-labelledby="titulo-artilharia" className="scroll-mt-20 space-y-5">
        <div className="border-b border-[#60A5FA]/15 pb-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93B4E8]">
            Destaques individuais
          </p>
          <h2
            id="titulo-artilharia"
            className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mt-1 leading-none"
          >
            Artilharia
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {ARTILHEIROS_OFICIAIS_4A_EDICAO.map(atleta => (
            <div
              key={atleta.posicao}
              className={`bg-[#0D1B34] rounded-2xl p-5 sm:p-6 flex items-center gap-4 border ${
                atleta.destaque
                  ? 'border-[#60A5FA]/20 border-t-2 border-t-[#FFD60A]'
                  : 'border-[#60A5FA]/15'
              }`}
            >
              <span
                className={`font-display text-4xl font-extrabold tabular-nums w-9 shrink-0 leading-none ${
                  atleta.destaque ? 'text-[#FFD60A]' : 'text-[#60A5FA]/60'
                }`}
              >
                {atleta.posicao}
              </span>

              <div className="relative w-12 h-12 shrink-0">
                <Image
                  src={atleta.escudoUrl}
                  alt={atleta.equipe}
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>

              <div className="min-w-0">
                <p
                  className={`text-[11px] font-bold uppercase tracking-[0.16em] ${
                    atleta.destaque ? 'text-[#FFD60A]' : 'text-[#93B4E8]'
                  }`}
                >
                  {atleta.titulo}
                </p>
                <p className="text-lg font-bold text-white leading-snug mt-0.5">
                  {atleta.nome}
                </p>
                <Link
                  href={`/equipes/${atleta.slug}`}
                  className="text-xs text-[#C7D9F4] hover:text-white transition-colors"
                >
                  {atleta.equipe}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Equipes (compacto e direto para celular) */}
      <section id="equipes" aria-labelledby="titulo-equipes" className="scroll-mt-20 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#60A5FA]/15 pb-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93B4E8]">
              Elencos
            </p>
            <h2
              id="titulo-equipes"
              className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mt-1 leading-none"
            >
              Equipes ({totalEquipes})
            </h2>
          </div>
          <p className="text-xs text-[#93B4E8]">
            {totalAtletas > 0 ? `${totalAtletas} atletas • ` : ''}Toque em uma equipe para ver o elenco
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#60A5FA]/15 border border-[#60A5FA]/15 rounded-2xl overflow-hidden">
          {equipes.map(eq => {
            const isCampeao = eq.slug === 'asa-sul-all-stars';
            const isVice = eq.slug === 'mentirinhas-fp';
            const isSemi = eq.slug === 'politeama' || eq.slug === 'adb-b';

            const statusLabel = isCampeao
              ? 'Bicampeão'
              : isVice
                ? 'Vice'
                : isSemi
                  ? 'Semifinalista'
                  : null;

            return (
              <Link
                key={eq.id}
                href={`/equipes/${eq.slug}`}
                className="group bg-[#0D1B34] hover:bg-[#13264A] active:bg-[#162E57] px-4 py-3.5 sm:p-4 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                    {eq.escudoUrl ? (
                      <img
                        src={eq.escudoUrl}
                        alt={eq.nome}
                        className="w-10 h-10 max-w-full max-h-full object-contain"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-lg bg-[#0A162C] border border-[#60A5FA]/20 flex items-center justify-center font-bold text-white text-xs">
                        <span>{eq.nomeCurto.substring(0, 2).toUpperCase()}</span>
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white group-hover:text-[#FFD60A] transition-colors truncate">
                      {eq.nome}
                    </p>
                    <p className="text-[11px] text-[#93B4E8] mt-0.5">
                      Grupo {eq.grupo} • {eq.totalAtletas} atletas
                      {statusLabel && (
                        <>
                          {' • '}
                          <span className={isCampeao ? 'text-[#FFD60A] font-semibold' : 'text-[#D7E3F5]'}>
                            {statusLabel}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </div>

                <ArrowUpRight className="w-4 h-4 text-[#60A5FA]/60 group-hover:text-white shrink-0 transition-colors" />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
