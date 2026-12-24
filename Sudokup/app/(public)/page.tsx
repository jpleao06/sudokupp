import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { listarPartidas } from '@/services/partidas-service';
import { listarEquipesDaEdicao } from '@/services/equipes-service';

export const revalidate = 60;

const CAMPEOES_ANTERIORES = [
  {
    edicao: '2ª Edição',
    ano: '2025',
    time: 'Sigmas da Bahia',
    fotoUrl: '/campeoes/edicao-2-sigmas.jpg',
    objectPosition: 'object-[50%_20%]',
  },
  {
    edicao: '1ª Edição',
    ano: '2024',
    time: 'Tik Taka',
    fotoUrl: '/campeoes/edicao-1-tiktaka.jpg',
    objectPosition: 'object-[50%_55%]',
  },
];

const ARTILHEIROS_4A_EDICAO = [
  {
    posicao: '01',
    titulo: 'Artilheiro',
    nome: 'Carlos Eduardo Rieche',
    equipe: 'Asa Sul All Stars',
    slug: 'asa-sul-all-stars',
    escudoUrl: '/escudos/asa-sul-all-stars.png',
    destaque: true,
  },
  {
    posicao: '02',
    titulo: 'Vice-artilheiro',
    nome: 'Bernardo',
    equipe: 'Mentirinhas FP',
    slug: 'mentirinhas-fp',
    escudoUrl: '/escudos/mentirinhas-fp.png',
    destaque: false,
  },
];

export default async function HomePage() {
  const [partidas, equipes] = await Promise.all([
    listarPartidas(),
    listarEquipesDaEdicao(),
  ]);

  const partidasEncerradas = partidas.filter(p => p.status === 'ENCERRADA');
  const finalMatch = partidas.find(p => p.fase === 'FINAL');

  const totalEdicoes = 4;
  const totalEquipes = equipes.length;
  const totalAtletas = equipes.reduce((acc, eq) => acc + eq.totalAtletas, 0);
  const totalPartidas = partidasEncerradas.length;
  const totalGols = partidasEncerradas.reduce(
    (acc, p) => acc + (p.placarCasa ?? 0) + (p.placarVisitante ?? 0),
    0
  );
  const mediaGols =
    totalPartidas > 0 ? (totalGols / totalPartidas).toFixed(1).replace('.', ',') : null;

  const localFinal =
    finalMatch?.local?.split('•')[0]?.trim() || 'Brasília/DF';

  const navegacao = [
    {
      href: '/jogos',
      titulo: 'Jogos',
      detalhe: totalPartidas > 0 ? `${totalPartidas} partidas e súmulas` : 'Tabela e resultados',
    },
    {
      href: '/classificacao',
      titulo: 'Classificação',
      detalhe: 'Tabelas dos grupos A, B, C e D',
    },
    {
      href: '/artilharia',
      titulo: 'Artilharia',
      detalhe: 'Artilheiro e vice da 4ª edição',
    },
    {
      href: '/disciplina',
      titulo: 'Disciplina',
      detalhe: 'Cartões e controle disciplinar',
    },
    {
      href: '/mata-mata',
      titulo: 'Mata-Mata',
      detalhe: 'Chaveamento das quartas à final',
    },
    {
      href: '/equipes',
      titulo: 'Equipes',
      detalhe: totalEquipes > 0 ? `${totalEquipes} elencos participantes` : 'Elencos da 4ª edição',
    },
  ];

  return (
    <div className="space-y-14 sm:space-y-24 pb-8">
      {/* 1. ABERTURA — ENQUADRAMENTO VERTICAL PARA CELULAR E STORIES */}
      <section
        aria-label="Anúncio da 5ª edição do SUDOKUP"
        className="relative min-h-[calc(100svh-5.5rem)] sm:min-h-[calc(100svh-7.5rem)] flex flex-col justify-between bg-[#0A1833] border border-[#60A5FA]/20 rounded-2xl px-5 py-6 sm:px-12 sm:py-10 overflow-hidden"
      >
        {/* Marcação geométrica sutil de quadra sobre azul-marinho */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[3px] bg-[#FFD60A]" />
          <div className="absolute inset-x-0 top-1/2 h-px bg-[#93C5FD]/[0.08]" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[270px] h-[270px] sm:w-[440px] sm:h-[440px] rounded-full border border-[#93C5FD]/[0.09]" />
        </div>

        {/* Topo discreto */}
        <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93B4E8]">
          <span>SUDOKUP</span>
          <span>Futsal • Brasília/DF</span>
        </div>

        {/* Bloco central */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center py-6 sm:py-10 animate-fade-up">
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 lg:w-48 lg:h-48 mb-6 sm:mb-8">
            <Image
              src="/logo.png"
              alt="Logo oficial do SUDOKUP"
              fill
              sizes="(max-width: 640px) 144px, (max-width: 1024px) 176px, 192px"
              className="object-contain"
              priority
            />
          </div>

          <h1 className="font-display text-[3.35rem] sm:text-7xl lg:text-[5.75rem] font-extrabold uppercase tracking-tight text-white leading-[0.94]">
            <span className="whitespace-nowrap">
              A <span className="text-[#FFD60A]">5ª edição</span>
            </span>
            <span className="block">vem aí</span>
          </h1>

          <div className="mt-5 sm:mt-8 py-2.5 px-5 border-y border-[#93C5FD]/25">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#F5F5F7]">
              Janeiro de 2027 • Brasília/DF
            </p>
          </div>

          <p className="mt-5 sm:mt-6 text-base sm:text-lg text-[#D7E3F5] max-w-md leading-relaxed">
            Boas festas! Nos vemos em quadra em 2027.
          </p>

          <p className="mt-2.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#93B4E8]">
            Mais informações em breve
          </p>
        </div>

        {/* Rodapé discreto da abertura */}
        <div className="relative z-10 flex items-center justify-center border-t border-[#93C5FD]/15 pt-4">
          <a
            href="#campeoes"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C7D9F4] hover:text-white transition-colors"
          >
            <span>Galeria dos campeões</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* 2. GALERIA DOS CAMPEÕES */}
      <section id="campeoes" aria-labelledby="titulo-campeoes" className="space-y-5 sm:space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#60A5FA]/15 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93B4E8]">
              Histórico
            </p>
            <h2
              id="titulo-campeoes"
              className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white mt-1 leading-none"
            >
              Galeria dos campeões
            </h2>
          </div>
          <Link
            href="/campeoes"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#C7D9F4] hover:text-white transition-colors self-start sm:self-auto"
          >
            <span>Ver página de campeões</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Destaque do Bicampeão (3ª e 4ª Edições — 2026) */}
        <article className="bg-[#0D1B34] border border-[#60A5FA]/20 border-t-2 border-t-[#FFD60A] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[380px] lg:col-span-7 bg-[#060D1A]">
            <Image
              src="/campeoes/edicao-3-asallstars.jpg"
              alt="Asa Sul All Stars, bicampeão do SUDOKUP"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-[50%_18%]"
            />
          </div>

          <div className="lg:col-span-5 p-5 sm:p-8 flex flex-col justify-between gap-6 sm:gap-8">
            <div className="space-y-4 sm:space-y-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFD60A]">
                Atual bicampeão • 3ª e 4ª edições
              </p>

              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0">
                  <Image
                    src="/escudos/asa-sul-all-stars.png"
                    alt="Escudo Asa Sul All Stars"
                    fill
                    sizes="56px"
                    className="object-contain"
                  />
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white leading-[0.95]">
                  Asa Sul All Stars
                </h3>
              </div>

              <p className="text-sm text-[#C7D9F4] leading-relaxed">
                Campeão nas duas edições de 2026. Na 4ª edição, garantiu o bi ao vencer o Mentirinhas FP por 3 × 1 na final.
              </p>
            </div>

            <div className="border-t border-[#60A5FA]/15 pt-4 sm:pt-5 grid grid-cols-2 gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93B4E8]">
                  3ª Edição
                </p>
                <p className="font-display text-2xl font-bold text-white mt-0.5 tabular-nums">
                  2026
                </p>
              </div>
              <div className="border-l border-[#60A5FA]/15 pl-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFD60A]">
                  4ª Edição
                </p>
                <p className="font-display text-2xl font-bold text-white mt-0.5 tabular-nums">
                  2026
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* Edições Anteriores (2ª e 1ª) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {CAMPEOES_ANTERIORES.map(item => (
            <article
              key={item.edicao}
              className="bg-[#0D1B34] border border-[#60A5FA]/15 rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-[#060D1A]">
                <Image
                  src={item.fotoUrl}
                  alt={`${item.time}, campeão da ${item.edicao} do SUDOKUP`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className={`object-cover ${item.objectPosition}`}
                />
              </div>

              <div className="p-5 sm:p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#93B4E8]">
                    {item.edicao} • {item.ano}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white mt-1 leading-none">
                    {item.time}
                  </h3>
                </div>
                <span className="text-xs font-medium text-[#C7D9F4] shrink-0">
                  Campeão
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. RETROSPECTO DA 4ª EDIÇÃO — FINAL E ARTILHEIROS */}
      <section aria-labelledby="titulo-retrospecto" className="space-y-5 sm:space-y-8">
        <div className="border-b border-[#60A5FA]/15 pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93B4E8]">
            4ª Edição • 2026
          </p>
          <h2
            id="titulo-retrospecto"
            className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white mt-1 leading-none"
          >
            Retrospecto da 4ª edição
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Placar da Final */}
          <div className="lg:col-span-7 bg-[#0D1B34] border border-[#60A5FA]/15 rounded-2xl p-5 sm:p-8 flex flex-col justify-between gap-7 sm:gap-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFD60A]">
                Final
              </span>
              <span className="text-xs text-[#93B4E8]">{localFinal}</span>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-6 py-2">
              {/* Time Casa / Campeão */}
              <div className="flex flex-col items-center text-center gap-2.5">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16">
                  <Image
                    src={finalMatch?.equipeCasa.escudoUrl || '/escudos/asa-sul-all-stars.png'}
                    alt={finalMatch?.equipeCasa.nome || 'Asa Sul All Stars'}
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-bold text-white leading-tight">
                    {finalMatch?.equipeCasa.nome || 'Asa Sul All Stars'}
                  </p>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFD60A] mt-1">
                    Campeão
                  </p>
                </div>
              </div>

              {/* Placar */}
              <div className="flex items-center gap-2 sm:gap-3 font-display text-5xl sm:text-6xl font-extrabold tabular-nums text-white leading-none px-1">
                <span>{finalMatch?.placarCasa ?? 3}</span>
                <span className="text-2xl sm:text-3xl text-[#60A5FA]/50">×</span>
                <span className="text-[#93B4E8]">{finalMatch?.placarVisitante ?? 1}</span>
              </div>

              {/* Time Visitante / Vice */}
              <div className="flex flex-col items-center text-center gap-2.5">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16">
                  <Image
                    src={finalMatch?.equipeVisitante.escudoUrl || '/escudos/mentirinhas-fp.png'}
                    alt={finalMatch?.equipeVisitante.nome || 'Mentirinhas FP'}
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-semibold text-[#D7E3F5] leading-tight">
                    {finalMatch?.equipeVisitante.nome || 'Mentirinhas FP'}
                  </p>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93B4E8] mt-1">
                    Vice
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#60A5FA]/15 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold">
              {finalMatch ? (
                <Link
                  href={`/jogos/${finalMatch.id}`}
                  className="inline-flex items-center gap-1 text-white hover:text-[#FFD60A] transition-colors py-1"
                >
                  <span>Ver súmula da final</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <Link
                  href="/jogos"
                  className="inline-flex items-center gap-1 text-white hover:text-[#FFD60A] transition-colors py-1"
                >
                  <span>Ver tabela de jogos</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              )}
              <Link
                href="/mata-mata"
                className="inline-flex items-center gap-1 text-[#C7D9F4] hover:text-white transition-colors py-1"
              >
                <span>Ver chaveamento</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Artilheiros */}
          <div className="lg:col-span-5 bg-[#0D1B34] border border-[#60A5FA]/15 rounded-2xl p-5 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#93B4E8]">
                Artilheiros
              </span>
              <Link
                href="/artilharia"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#C7D9F4] hover:text-white transition-colors"
              >
                <span>Ver artilharia</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-[#60A5FA]/15 my-3 sm:my-4">
              {ARTILHEIROS_4A_EDICAO.map(atleta => (
                <div key={atleta.posicao} className="py-4 flex items-center gap-3.5 sm:gap-4">
                  <span
                    className={`font-display text-3xl font-extrabold tabular-nums w-8 shrink-0 leading-none ${
                      atleta.destaque ? 'text-[#FFD60A]' : 'text-[#60A5FA]/60'
                    }`}
                  >
                    {atleta.posicao}
                  </span>

                  <div className="relative w-10 h-10 shrink-0">
                    <Image
                      src={atleta.escudoUrl}
                      alt={atleta.equipe}
                      fill
                      sizes="40px"
                      className="object-contain"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-base font-bold text-white leading-snug">
                      {atleta.nome}
                    </p>
                    <p className="text-xs text-[#93B4E8] mt-0.5">
                      <Link
                        href={`/equipes/${atleta.slug}`}
                        className="hover:text-white transition-colors"
                      >
                        {atleta.equipe}
                      </Link>
                      {' • '}
                      <span className={atleta.destaque ? 'text-[#FFD60A]' : 'text-[#C7D9F4]'}>
                        {atleta.titulo}
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="border-t border-[#60A5FA]/15 pt-4 text-xs text-[#93B4E8]">
              Destaques de gols registrados na 4ª edição.
            </p>
          </div>
        </div>
      </section>

      {/* 4. NÚMEROS DO CAMPEONATO (SOMENTE DADOS REAIS DO BANCO) */}
      {totalEquipes > 0 && totalPartidas > 0 && (
        <section aria-labelledby="titulo-numeros" className="space-y-5 sm:space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#60A5FA]/15 pb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93B4E8]">
                Dados oficiais
              </p>
              <h2
                id="titulo-numeros"
                className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white mt-1 leading-none"
              >
                Números do campeonato
              </h2>
            </div>
            <p className="text-xs text-[#93B4E8]">
              4ª edição (2026){totalAtletas > 0 ? ` • ${totalAtletas} atletas` : ''}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#60A5FA]/15 border border-[#60A5FA]/15 rounded-2xl overflow-hidden">
            <div className="bg-[#0D1B34] p-5 sm:p-8">
              <p className="font-display text-5xl sm:text-6xl font-extrabold tabular-nums text-[#FFD60A] leading-none">
                {totalEdicoes}
              </p>
              <p className="text-sm font-semibold text-white mt-3">Edições realizadas</p>
              <p className="text-xs text-[#93B4E8] mt-0.5">2024 a 2026</p>
            </div>

            <div className="bg-[#0D1B34] p-5 sm:p-8">
              <p className="font-display text-5xl sm:text-6xl font-extrabold tabular-nums text-white leading-none">
                {totalEquipes}
              </p>
              <p className="text-sm font-semibold text-white mt-3">Equipes</p>
              <p className="text-xs text-[#93B4E8] mt-0.5">Na 4ª edição</p>
            </div>

            <div className="bg-[#0D1B34] p-5 sm:p-8">
              <p className="font-display text-5xl sm:text-6xl font-extrabold tabular-nums text-white leading-none">
                {totalPartidas}
              </p>
              <p className="text-sm font-semibold text-white mt-3">Partidas disputadas</p>
              <p className="text-xs text-[#93B4E8] mt-0.5">Grupos ao mata-mata</p>
            </div>

            <div className="bg-[#0D1B34] p-5 sm:p-8">
              <p className="font-display text-5xl sm:text-6xl font-extrabold tabular-nums text-white leading-none">
                {totalGols}
              </p>
              <p className="text-sm font-semibold text-white mt-3">Gols marcados</p>
              <p className="text-xs text-[#93B4E8] mt-0.5">
                {mediaGols ? `Média de ${mediaGols} por jogo` : 'Na 4ª edição'}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 5. LINKS DE NAVEGAÇÃO */}
      <section aria-labelledby="titulo-navegacao" className="space-y-5 sm:space-y-6">
        <div className="border-b border-[#60A5FA]/15 pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93B4E8]">
            Arquivo da 4ª edição
          </p>
          <h2
            id="titulo-navegacao"
            className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white mt-1 leading-none"
          >
            Acompanhe tudo do torneio
          </h2>
        </div>

        <nav
          aria-label="Seções do campeonato"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#60A5FA]/15 border border-[#60A5FA]/15 rounded-2xl overflow-hidden"
        >
          {navegacao.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="group bg-[#0D1B34] hover:bg-[#13264A] active:bg-[#162E57] min-h-[72px] p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors"
            >
              <div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white group-hover:text-[#FFD60A] transition-colors leading-none">
                  {item.titulo}
                </h3>
                <p className="text-xs text-[#93B4E8] mt-1.5">{item.detalhe}</p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#60A5FA]/60 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </Link>
          ))}
        </nav>
      </section>
    </div>
  );
}
