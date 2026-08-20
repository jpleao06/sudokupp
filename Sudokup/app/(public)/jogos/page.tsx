import { listarPartidas } from '@/services/partidas-service';
import { CardPartida } from '@/components/partidas/card-partida';
import Link from 'next/link';

export const revalidate = 10;

export default async function JogosPage({ searchParams }: { searchParams?: { fase?: string } }) {
  const faseFiltro = searchParams?.fase;
  const partidas = await listarPartidas({ fase: faseFiltro as any });

  const fases = [
    { key: '', label: 'Todos os Jogos' },
    { key: 'GRUPOS', label: 'Fase de Grupos' },
    { key: 'QUARTAS', label: 'Quartas de Final' },
    { key: 'SEMIFINAL', label: 'Semifinais' },
    { key: 'FINAL', label: 'Grande Final' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight-apple">Tabela de Jogos</h1>
        <p className="text-[#86868B] text-sm mt-1">Confrontos e resultados oficiais do SUDOKUP 4ª Edição.</p>
      </div>

      {/* Segmented Filter Pills */}
      <div className="flex items-center space-x-1.5 overflow-x-auto pb-2">
        <div className="inline-flex bg-white/[0.04] p-1 rounded-2xl border border-white/[0.06]">
          {fases.map(f => {
            const ativo = (faseFiltro || '') === f.key;
            return (
              <Link
                key={f.key}
                href={f.key ? `/jogos?fase=${f.key}` : '/jogos'}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-tight-apple transition-all whitespace-nowrap ${
                  ativo
                    ? 'bg-white text-black font-bold shadow-sm'
                    : 'text-[#86868B] hover:text-white'
                }`}
              >
                {f.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Grid de Jogos */}
      {partidas.length === 0 ? (
        <div className="bg-[#121215]/80 border border-white/[0.08] rounded-3xl p-12 text-center">
          <p className="text-[#86868B] font-medium text-sm">Nenhum jogo encontrado nesta categoria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {partidas.map(p => (
            <CardPartida key={p.id} {...p} dataHora={p.dataHora} status={p.status as any} fase={p.fase} />
          ))}
        </div>
      )}
    </div>
  );
}
