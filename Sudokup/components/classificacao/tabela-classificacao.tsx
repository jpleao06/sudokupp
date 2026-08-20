'use client';

import { useState } from 'react';
import { EquipeEstatistica, Grupo } from '@/lib/sudokup-engine/types';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface Props {
  grupos: Record<Grupo, EquipeEstatistica[]>;
}

export function TabelaClassificacao({ grupos }: Props) {
  const [grupoAtivo, setGrupoAtivo] = useState<Grupo>('A');
  const [detalhesExpandidos, setDetalhesExpandidos] = useState<string | null>(null);

  const listaGrupos: Grupo[] = ['A', 'B', 'C', 'D'];

  const toggleDetalhe = (equipeId: string) => {
    setDetalhesExpandidos(detalhesExpandidos === equipeId ? null : equipeId);
  };

  return (
    <div className="space-y-6">
      {/* Apple Segmented Control para Grupos */}
      <div className="flex items-center justify-center sm:justify-start">
        <div className="inline-flex bg-white/[0.06] p-1 rounded-2xl border border-white/[0.08]">
          {listaGrupos.map(g => (
            <button
              key={g}
              onClick={() => setGrupoAtivo(g)}
              className={`px-5 py-2 rounded-xl text-xs font-semibold tracking-tight-apple transition-all duration-200 ${
                grupoAtivo === g
                  ? 'bg-white text-black font-bold shadow-md'
                  : 'text-[#86868B] hover:text-white'
              }`}
            >
              Grupo {g}
            </button>
          ))}
        </div>
      </div>

      {/* Tabela Apple Card */}
      <div className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl overflow-hidden shadow-xl">
        <div className="px-6 py-4 border-b border-white/[0.06] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#0A84FF]"></span>
            <h3 className="font-bold text-base text-white tracking-tight-apple">Grupo {grupoAtivo}</h3>
          </div>
          <span className="text-xs text-[#86868B] font-medium">Os 2 primeiros avançam</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-white/[0.02] text-[#86868B] font-semibold text-[11px] uppercase tracking-wider border-b border-white/[0.06]">
              <tr>
                <th className="py-3 px-4 text-center w-10">#</th>
                <th className="py-3 px-4">Equipe</th>
                <th className="py-3 px-2 text-center">J</th>
                <th className="py-3 px-2 text-center hidden sm:table-cell">V</th>
                <th className="py-3 px-2 text-center hidden sm:table-cell">VP</th>
                <th className="py-3 px-2 text-center hidden sm:table-cell">DP</th>
                <th className="py-3 px-2 text-center hidden sm:table-cell">D</th>
                <th className="py-3 px-2 text-center hidden md:table-cell">GP</th>
                <th className="py-3 px-2 text-center hidden md:table-cell">GC</th>
                <th className="py-3 px-2 text-center">SG</th>
                <th className="py-3 px-4 text-center font-bold text-white">PTS</th>
                <th className="py-3 px-2 text-center sm:hidden"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {grupos[grupoAtivo]?.map(eq => {
                const classificado = eq.classificado;
                const expandido = detalhesExpandidos === eq.equipeId;

                return (
                  <>
                    <tr
                      key={eq.equipeId}
                      className={`hover:bg-white/[0.03] transition-colors ${
                        classificado ? 'bg-[#0A84FF]/[0.03]' : ''
                      }`}
                    >
                      {/* Posição */}
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`w-6 h-6 rounded-full inline-flex items-center justify-center font-bold text-xs ${
                            classificado
                              ? 'bg-[#0A84FF] text-white shadow-sm'
                              : 'text-[#86868B]'
                          }`}
                        >
                          {eq.posicao}
                        </span>
                      </td>

                      {/* Equipe */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-7 h-7 flex items-center justify-center font-bold text-white text-[10px] flex-shrink-0">
                            {eq.escudoUrl ? (
                              <img src={eq.escudoUrl} alt={eq.nome} className="w-7 h-7 object-contain" />
                            ) : (
                              <div className="w-7 h-7 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center">
                                <span>{eq.nomeCurto.substring(0, 2).toUpperCase()}</span>
                              </div>
                            )}
                          </div>
                          <div>
                            <span className="font-semibold text-white tracking-tight-apple block">
                              {eq.nome}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* J */}
                      <td className="py-3.5 px-2 text-center text-[#D1D1D6] font-medium">{eq.jogos}</td>

                      {/* V, VP, DP, D */}
                      <td className="py-3.5 px-2 text-center text-[#D1D1D6] hidden sm:table-cell">{eq.vitorias}</td>
                      <td className="py-3.5 px-2 text-center text-[#FFD60A] font-medium hidden sm:table-cell">{eq.vitoriasPenaltis}</td>
                      <td className="py-3.5 px-2 text-center text-[#FF9F0A] hidden sm:table-cell">{eq.derrotasPenaltis}</td>
                      <td className="py-3.5 px-2 text-center text-[#86868B] hidden sm:table-cell">{eq.derrotas}</td>

                      {/* GP, GC */}
                      <td className="py-3.5 px-2 text-center text-[#D1D1D6] hidden md:table-cell">{eq.golsPro}</td>
                      <td className="py-3.5 px-2 text-center text-[#86868B] hidden md:table-cell">{eq.golsContra}</td>

                      {/* SG */}
                      <td className="py-3.5 px-2 text-center font-semibold">
                        <span className={eq.saldoGols > 0 ? 'text-[#30D158]' : eq.saldoGols < 0 ? 'text-[#FF453A]' : 'text-[#86868B]'}>
                          {eq.saldoGols > 0 ? `+${eq.saldoGols}` : eq.saldoGols}
                        </span>
                      </td>

                      {/* PTS */}
                      <td className="py-3.5 px-4 text-center">
                        <span className="font-bold text-base text-white tracking-tight-apple">
                          {eq.pontos}
                        </span>
                      </td>

                      {/* Toggle Mobile */}
                      <td className="py-3.5 px-2 text-center sm:hidden">
                        <button
                          onClick={() => toggleDetalhe(eq.equipeId)}
                          className="p-1 rounded-lg text-[#86868B] hover:text-white"
                        >
                          {expandido ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </td>
                    </tr>

                    {/* Detalhes Expandidos Mobile */}
                    {expandido && (
                      <tr className="bg-white/[0.02] sm:hidden">
                        <td colSpan={6} className="p-3 border-b border-white/[0.04]">
                          <div className="grid grid-cols-3 gap-2 text-center text-xs">
                            <div className="bg-white/[0.04] p-2 rounded-xl">
                              <span className="text-[#86868B] text-[10px] block">VITÓRIAS</span>
                              <span className="font-bold text-white">{eq.vitorias} / {eq.vitoriasPenaltis} PK</span>
                            </div>
                            <div className="bg-white/[0.04] p-2 rounded-xl">
                              <span className="text-[#86868B] text-[10px] block">DERROTAS</span>
                              <span className="font-bold text-white">{eq.derrotas} / {eq.derrotasPenaltis} PK</span>
                            </div>
                            <div className="bg-white/[0.04] p-2 rounded-xl">
                              <span className="text-[#86868B] text-[10px] block">GOLS (GP/GC)</span>
                              <span className="font-bold text-white">{eq.golsPro} / {eq.golsContra}</span>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
