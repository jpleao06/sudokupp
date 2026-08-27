import Link from 'next/link';
import Image from 'next/image';
import { listarPartidas } from '@/services/partidas-service';
import { obterClassificacaoGrupos, obterRankingArtilharia } from '@/services/estatisticas-service';
import { CardPartida } from '@/components/partidas/card-partida';
import { TabelaClassificacao } from '@/components/classificacao/tabela-classificacao';
import { RankingArtilharia } from '@/components/artilharia/ranking-artilharia';
import { Trophy, Calendar, Flame, ChevronRight, Sparkles, Award, Star } from 'lucide-react';

export const revalidate = 10;

export default async function HomePage() {
  const partidas = await listarPartidas();
  const classificacoes = await obterClassificacaoGrupos();
  const artilheiros = await obterRankingArtilharia();

  const finalMatch = partidas.find(p => p.fase === 'FINAL');
  const semiMatches = partidas.filter(p => p.fase === 'SEMIFINAL');
  const ultimosResultados = partidas.filter(p => p.status === 'ENCERRADA').slice(-6).reverse();

  return (
    <div className="space-y-14">
      {/* HERO BANNER - DESTAQUE DO BICAMPEÃO ASA SUL ALL STARS */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#FFD60A]/15 via-white/[0.05] to-[#0A84FF]/10 border border-[#FFD60A]/30 p-6 sm:p-12 overflow-hidden shadow-2xl backdrop-blur-xl">
        {/* Marca d'água de Fundo com Escudo do Campeão */}
        <div className="absolute right-[-30px] sm:right-4 top-1/2 -translate-y-1/2 w-64 sm:w-80 md:w-[380px] aspect-square opacity-20 sm:opacity-25 pointer-events-none select-none">
          <Image
            src="/campeoes/escudo-asasul.png"
            alt="Asa Sul All Stars Escudo Fundo"
            fill
            className="object-contain drop-shadow-2xl"
            priority
          />
        </div>

        <div className="relative z-10 max-w-3xl space-y-6">
          {/* Badge Oficial de Bicampeão */}
          <div className="inline-flex items-center space-x-2 bg-[#FFD60A]/15 border border-[#FFD60A]/40 text-[#FFD60A] text-xs font-extrabold px-4 py-1.5 rounded-full shadow-lg backdrop-blur-md">
            <Trophy className="w-4 h-4 text-[#FFD60A]" />
            <span className="tracking-wide uppercase">SUDOKUP 4ª Edição Concluída • Temos um Bicampeão!</span>
            <Sparkles className="w-3.5 h-3.5 text-[#FFD60A] animate-spin" />
          </div>

          {/* Cabeçalho do Campeão */}
          <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-5">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 bg-white/[0.08] p-2.5 rounded-3xl border border-[#FFD60A]/30 shadow-xl flex items-center justify-center">
              <Image
                src="/campeoes/escudo-asasul.png"
                alt="Asa Sul All Stars Escudo"
                fill
                className="object-contain p-1.5 drop-shadow-md"
                priority
              />
            </div>
            <div>
              <div className="flex items-center space-x-1.5 text-[#FFD60A] mb-1">
                <Star className="w-4 h-4 fill-[#FFD60A] text-[#FFD60A]" />
                <Star className="w-4 h-4 fill-[#FFD60A] text-[#FFD60A]" />
                <span className="text-xs font-black uppercase tracking-wider text-[#FFD60A] ml-1">
                  Bicampeão Consecutivo (Edição 3 & 4)
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight-apple leading-[1.05]">
                ASA SUL ALL STARS
              </h1>
              <p className="text-sm sm:text-base text-[#D1D1D6] font-semibold mt-1">
                O Grande Campeão da 4ª Edição do SUDOKUP Brasília! 🏆
              </p>
            </div>
          </div>

          <p className="text-[#A1A1A6] text-sm sm:text-base leading-relaxed max-w-2xl">
            Com uma campanha brilhante e vitória de <strong className="text-white font-bold">3 a 1</strong> sobre o <span className="text-[#D1D1D6]">Mentirinhas FP</span> na Grande Final, o Asa Sul All Stars confirma sua supremacia e ergue a taça mais uma vez na capital federal.
          </p>

          {/* Cards Rápidos com os Jogos Decisivos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {/* Card Final */}
            <div className="bg-black/40 border border-[#FFD60A]/25 rounded-2xl p-3.5 backdrop-blur-md flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="flex items-center space-x-1 text-[11px] font-bold text-[#FFD60A]">
                  <Award className="w-3.5 h-3.5" />
                  <span>GRANDE FINAL</span>
                </div>
                <div className="text-xs text-white font-semibold">
                  Asa Sul All Stars <span className="text-[#FFD60A] font-black text-sm">3 × 1</span> Mentirinhas
                </div>
              </div>
              <span className="text-[10px] font-bold bg-[#FFD60A]/10 text-[#FFD60A] border border-[#FFD60A]/30 px-2 py-0.5 rounded-full">
                Taça Conquistada 🏆
              </span>
            </div>

            {/* Card Semifinal Histórica */}
            <div className="bg-black/40 border border-white/[0.1] rounded-2xl p-3.5 backdrop-blur-md flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="flex items-center space-x-1 text-[11px] font-bold text-[#0A84FF]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>SEMIFINAL ÉPICA</span>
                </div>
                <div className="text-xs text-white font-semibold">
                  Politeama <span className="text-white font-black">3 (2) × (3) 3</span> Mentirinhas
                </div>
              </div>
              <span className="text-[10px] font-bold bg-[#0A84FF]/10 text-[#0A84FF] border border-[#0A84FF]/30 px-2 py-0.5 rounded-full">
                Decisão nos Pênaltis ⚡
              </span>
            </div>
          </div>

          {/* Ações Rápidas */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/campeoes"
              className="bg-[#FFD60A] hover:bg-[#FFE033] text-black font-extrabold text-xs px-6 py-3 rounded-full transition-all shadow-lg shadow-yellow-500/20 active:scale-95 flex items-center space-x-2"
            >
              <Trophy className="w-4 h-4 text-black" />
              <span>Ver Galeria dos Campeões</span>
            </Link>
            <Link
              href="/mata-mata"
              className="bg-white/[0.08] hover:bg-white/[0.15] text-[#F5F5F7] font-semibold text-xs px-5 py-3 rounded-full border border-white/[0.12] transition-all flex items-center space-x-1.5"
            >
              <span>Chaveamento Final</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/jogos"
              className="bg-white/[0.04] hover:bg-white/[0.08] text-[#A1A1A6] hover:text-white font-medium text-xs px-4 py-3 rounded-full border border-white/[0.06] transition-all"
            >
              Todos os Jogos
            </Link>
          </div>
        </div>
      </div>

      {/* Jogos do Mata-Mata e Decisões */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight-apple flex items-center space-x-2">
              <Trophy className="w-6 h-6 text-[#FFD60A]" />
              <span>Resultados das Fases Decisivas</span>
            </h2>
            <p className="text-xs text-[#86868B] mt-0.5">
              Confrontos das Semifinais, Grande Final e últimos jogos do torneio.
            </p>
          </div>
          <Link href="/jogos" className="text-xs font-semibold text-[#0A84FF] hover:underline flex items-center space-x-0.5">
            <span>Ver Todos</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ultimosResultados.slice(0, 6).map(p => (
            <CardPartida key={p.id} {...p} dataHora={p.dataHora} status={p.status as any} fase={p.fase} />
          ))}
        </div>
      </div>

      {/* Classificação Resumida dos Grupos */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight-apple">Classificação dos Grupos</h2>
            <p className="text-xs text-[#86868B] mt-0.5">Desempenho oficial das 15 equipes na Fase de Grupos.</p>
          </div>
          <Link href="/classificacao" className="text-xs font-semibold text-[#0A84FF] hover:underline flex items-center space-x-0.5">
            <span>Tabela Completa</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <TabelaClassificacao grupos={classificacoes} />
      </div>

      {/* Artilharia */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight-apple flex items-center space-x-2">
              <Flame className="w-5 h-5 text-[#FF453A]" />
              <span>Artilharia do Campeonato</span>
            </h2>
            <p className="text-xs text-[#86868B] mt-0.5">Principais goleadores da 4ª Edição do SUDOKUP.</p>
          </div>
          <Link href="/artilharia" className="text-xs font-semibold text-[#0A84FF] hover:underline flex items-center space-x-0.5">
            <span>Ranking Completo</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <RankingArtilharia artilheiros={artilheiros.slice(0, 5)} />
      </div>
    </div>
  );
}

