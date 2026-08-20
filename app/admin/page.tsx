import Link from 'next/link';
import { listarPartidas } from '@/services/partidas-service';
import { prisma } from '@/lib/prisma/client';
import { Play, Plus, Users, QrCode } from 'lucide-react';

export const revalidate = 0;

export default async function AdminDashboardPage() {
  const partidas = await listarPartidas();
  const totalPartidas = partidas.length;
  const partidasEncerradas = partidas.filter(p => p.status === 'ENCERRADA').length;
  const partidasRestantes = totalPartidas - partidasEncerradas;

  const edicaoAtiva = await prisma.edicao.findFirst({ where: { ativa: true } });
  const totalGols = await prisma.gol.count({ where: { partida: { edicaoId: edicaoAtiva?.id } } });
  const totalAtletas = await prisma.atleta.count({ where: { participacao: { edicaoId: edicaoAtiva?.id } } });
  const totalVermelhos = await prisma.cartao.count({
    where: { partida: { edicaoId: edicaoAtiva?.id }, tipo: 'VERMELHO' },
  });

  const jogosDeHojeOuProximos = partidas.filter(p => p.status === 'AGENDADA' || p.status === 'EM_ANDAMENTO');
  const ultimosResultados = partidas.filter(p => p.status === 'ENCERRADA').slice(-4).reverse();

  return (
    <div className="space-y-10">
      {/* Header Dashboard */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight-apple">Painel Administrativo</h1>
          <p className="text-[#86868B] text-sm mt-0.5">Gestão em tempo real do SUDOKUP 4ª Edição</p>
        </div>

        {/* Quick Action Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/partidas"
            className="bg-white hover:bg-[#F5F5F7] text-black font-bold text-xs px-4 py-2 rounded-full flex items-center space-x-1.5 transition-all shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Adicionar Jogo</span>
          </Link>
          <Link
            href="/admin/atletas"
            className="bg-white/[0.06] hover:bg-white/[0.12] text-[#F5F5F7] font-semibold text-xs px-4 py-2 rounded-full border border-white/[0.08] flex items-center space-x-1.5 transition-all"
          >
            <Users className="w-3.5 h-3.5" />
            <span>Novo Atleta</span>
          </Link>
          <Link
            href="/admin/qrcode"
            className="bg-white/[0.06] hover:bg-white/[0.12] text-[#F5F5F7] font-semibold text-xs px-4 py-2 rounded-full border border-white/[0.08] flex items-center space-x-1.5 transition-all"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>QR Code</span>
          </Link>
        </div>
      </div>

      {/* Apple Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-5 shadow-lg">
          <span className="text-[#86868B] text-[11px] font-medium block">REALIZADAS</span>
          <span className="text-2xl font-bold text-white mt-1 block tracking-tight-apple">{partidasEncerradas}/{totalPartidas}</span>
        </div>
        <div className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-5 shadow-lg">
          <span className="text-[#86868B] text-[11px] font-medium block">RESTANTES</span>
          <span className="text-2xl font-bold text-[#0A84FF] mt-1 block tracking-tight-apple">{partidasRestantes}</span>
        </div>
        <div className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-5 shadow-lg">
          <span className="text-[#86868B] text-[11px] font-medium block">GOLS MARCADOS</span>
          <span className="text-2xl font-bold text-[#FFD60A] mt-1 block tracking-tight-apple">{totalGols}</span>
        </div>
        <div className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-5 shadow-lg">
          <span className="text-[#86868B] text-[11px] font-medium block">ATLETAS</span>
          <span className="text-2xl font-bold text-white mt-1 block tracking-tight-apple">{totalAtletas}</span>
        </div>
        <div className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-5 shadow-lg">
          <span className="text-[#86868B] text-[11px] font-medium block">EXPULSÕES</span>
          <span className="text-2xl font-bold text-[#FF453A] mt-1 block tracking-tight-apple">{totalVermelhos}</span>
        </div>
        <div className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-5 shadow-lg">
          <span className="text-[#86868B] text-[11px] font-medium block">FASE ATUAL</span>
          <span className="text-sm font-bold text-[#30D158] mt-2 block tracking-tight-apple">Grupos</span>
        </div>
      </div>

      {/* Seção Lançamento Rápido no Celular */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white tracking-tight-apple flex items-center space-x-2">
            <Play className="w-5 h-5 text-[#30D158]" />
            <span>Próximas Partidas — Lançamento na Súmula</span>
          </h2>
          <span className="text-xs text-[#86868B]">Toque para lançar</span>
        </div>

        {jogosDeHojeOuProximos.length === 0 ? (
          <div className="bg-[#121215]/80 border border-white/[0.08] rounded-3xl p-8 text-center text-[#86868B] text-sm">
            Todas as partidas cadastradas foram concluídas.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {jogosDeHojeOuProximos.map(p => (
              <div
                key={p.id}
                className="bg-[#121215]/90 border border-white/[0.08] hover:border-white/[0.18] rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4 transition-all"
              >
                <div className="flex items-center justify-between text-xs font-medium text-[#86868B] border-b border-white/[0.06] pb-2">
                  <span>{p.fase === 'GRUPOS' ? `Grupo ${p.grupo}` : p.fase}</span>
                  <span className="text-[#0A84FF] font-semibold">{p.status}</span>
                </div>

                <div className="flex items-center justify-between text-center px-2">
                  <div className="flex flex-col items-center w-1/3">
                    <span className="font-bold text-white text-sm tracking-tight-apple">{p.equipeCasa.nomeCurto}</span>
                  </div>
                  <span className="font-bold text-[#545458] text-sm">VS</span>
                  <div className="flex flex-col items-center w-1/3">
                    <span className="font-bold text-white text-sm tracking-tight-apple">{p.equipeVisitante.nomeCurto}</span>
                  </div>
                </div>

                <Link
                  href={`/admin/partidas/${p.id}/resultado`}
                  className="w-full py-3 rounded-full font-bold text-white text-xs bg-[#0071E3] hover:bg-[#0077ED] flex items-center justify-center space-x-1.5 transition-all shadow-md shadow-blue-500/20 active:scale-[0.98]"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Lançar Resultado na Súmula</span>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Resultados Anteriores para Edição */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white tracking-tight-apple">Últimos Resultados (Editar)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ultimosResultados.map(p => (
            <div key={p.id} className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-5 flex items-center justify-between shadow-lg">
              <div>
                <span className="text-[11px] text-[#86868B] block mb-1">
                  {p.fase === 'GRUPOS' ? `Grupo ${p.grupo}` : p.fase}
                </span>
                <span className="font-bold text-white text-sm tracking-tight-apple">
                  {p.equipeCasa.nomeCurto} {p.placarCasa} x {p.placarVisitante} {p.equipeVisitante.nomeCurto}
                </span>
              </div>
              <Link
                href={`/admin/partidas/${p.id}/resultado`}
                className="text-xs font-semibold text-[#FFD60A] bg-[#FFD60A]/10 hover:bg-[#FFD60A]/20 border border-[#FFD60A]/30 px-3.5 py-1.5 rounded-full transition-colors"
              >
                Editar
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
