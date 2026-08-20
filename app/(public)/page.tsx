import Link from 'next/link';
import Image from 'next/image';
import { listarPartidas } from '@/services/partidas-service';
import { obterClassificacaoGrupos, obterRankingArtilharia } from '@/services/estatisticas-service';
import { CardPartida } from '@/components/partidas/card-partida';
import { TabelaClassificacao } from '@/components/classificacao/tabela-classificacao';
import { RankingArtilharia } from '@/components/artilharia/ranking-artilharia';
import { Trophy, Calendar, Flame, ChevronRight } from 'lucide-react';

export const revalidate = 10;

export default async function HomePage() {
  const partidas = await listarPartidas();
  const classificacoes = await obterClassificacaoGrupos();
  const artilheiros = await obterRankingArtilharia();

  const ultimosResultados = partidas.filter(p => p.status === 'ENCERRADA').slice(-4).reverse();
  const proximosJogos = partidas.filter(p => p.status === 'AGENDADA' || p.status === 'EM_ANDAMENTO').slice(0, 4);

  return (
    <div className="space-y-16">
      {/* Apple Style Hero com Logo Oficial Grande e Meio Apagada à Direita */}
      <div className="relative rounded-3xl bg-gradient-to-b from-white/[0.07] to-transparent border border-white/[0.08] p-8 sm:p-14 overflow-hidden shadow-2xl">
        {/* Logo Grande Meio Apagada / Marca d'água no Lado Direito */}
        <div className="absolute right-[-40px] sm:right-6 top-1/2 -translate-y-1/2 w-64 sm:w-96 md:w-[420px] aspect-square opacity-20 sm:opacity-25 pointer-events-none select-none transition-opacity duration-300">
          <Image
            src="/logo.png"
            alt="SUDOKUP Futsal Logo Fundo"
            fill
            className="object-contain"
            priority
          />
        </div>

        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center space-x-2.5 bg-white/[0.06] border border-white/[0.1] text-white text-xs font-semibold px-3.5 py-1.5 rounded-full backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#30D158] animate-pulse"></span>
            <span>4ª Edição em Andamento • Brasília/DF</span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0">
              <Image
                src="/logo.png"
                alt="SUDOKUP Logo"
                fill
                className="object-contain drop-shadow-md"
                priority
              />
            </div>
            <div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight-apple leading-[1.05]">
                SUDOKUP
              </h1>
              <p className="text-xs sm:text-sm text-[#86868B] font-semibold uppercase tracking-wider">
                Campeonato Oficial de Futsal
              </p>
            </div>
          </div>

          <p className="text-[#A1A1A6] text-base sm:text-lg font-normal leading-relaxed">
            Acompanhe resultados em tempo real, tabelas de classificação, artilharia e o chaveamento oficial com a experiência esportiva definitiva da capital.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/jogos"
              className="bg-white hover:bg-[#F5F5F7] text-black font-bold text-xs px-5 py-3 rounded-full transition-all shadow-md active:scale-95"
            >
              Ver Tabela de Jogos
            </Link>
            <Link
              href="/classificacao"
              className="bg-white/[0.06] hover:bg-white/[0.12] text-[#F5F5F7] font-semibold text-xs px-5 py-3 rounded-full border border-white/[0.08] transition-all"
            >
              Classificação dos Grupos
            </Link>
          </div>
        </div>
      </div>

      {/* Próximas Partidas & Resultados */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Próximos Jogos */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white tracking-tight-apple flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-[#0A84FF]" />
              <span>Próximas Partidas</span>
            </h2>
            <Link href="/jogos" className="text-xs font-semibold text-[#0A84FF] hover:underline flex items-center space-x-0.5">
              <span>Todas</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {proximosJogos.length === 0 ? (
            <div className="bg-[#121215]/80 border border-white/[0.08] rounded-3xl p-8 text-center text-[#86868B] text-sm">
              Nenhuma partida agendada no momento.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {proximosJogos.map(p => (
                <CardPartida key={p.id} {...p} dataHora={p.dataHora} status={p.status as any} fase={p.fase} />
              ))}
            </div>
          )}
        </div>

        {/* Últimos Resultados */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white tracking-tight-apple flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-[#FFD60A]" />
              <span>Últimos Resultados</span>
            </h2>
            <Link href="/jogos" className="text-xs font-semibold text-[#0A84FF] hover:underline flex items-center space-x-0.5">
              <span>Todos</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {ultimosResultados.length === 0 ? (
            <div className="bg-[#121215]/80 border border-white/[0.08] rounded-3xl p-8 text-center text-[#86868B] text-sm">
              Nenhum resultado encerrado ainda.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ultimosResultados.map(p => (
                <CardPartida key={p.id} {...p} dataHora={p.dataHora} status={p.status as any} fase={p.fase} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Classificação Resumida */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white tracking-tight-apple">Classificação dos Grupos</h2>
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
          <h2 className="text-xl font-bold text-white tracking-tight-apple flex items-center space-x-2">
            <Flame className="w-5 h-5 text-[#FF453A]" />
            <span>Top Artilheiros</span>
          </h2>
          <Link href="/artilharia" className="text-xs font-semibold text-[#0A84FF] hover:underline flex items-center space-x-0.5">
            <span>Ranking Completo</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <RankingArtilharia artilheiros={artilheiros.slice(0, 3)} />
      </div>
    </div>
  );
}
