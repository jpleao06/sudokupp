'use client';

import { Fragment, useState } from 'react';
import Link from 'next/link';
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
    <div className="space-y-4 sm:space-y-5">
      {/* Seletor de Grupos */}
      <div className="grid grid-cols-4 sm:inline-grid gap-1 bg-[#0A162C] p-1 rounded-xl border border-[#60A5FA]/15">
        {listaGrupos.map(g => (
          <button
            key={g}
            type="button"
            onClick={() => {
              setGrupoAtivo(g);
              setDetalhesExpandidos(null);
            }}
            className={`px-3 sm:px-5 py-2.5 sm:py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
              grupoAtivo === g
                ? 'bg-white text-[#060D1A]'
                : 'text-[#93B4E8] hover:text-white'
            }`}
          >
            Grupo {g}
          </button>
        ))}
      </div>

      {/* Tabela */}
      <div className="bg-[#0D1B34] border border-[#60A5FA]/15 rounded-2xl overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-[#60A5FA]/15 flex items-center justify-between gap-2">
          <h3 className="font-display text-xl font-extrabold uppercase tracking-tight text-white">
            Grupo {grupoAtivo}
          </h3>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93B4E8]">
            2 primeiros avançam
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#0A162C]/70 text-[#93B4E8] font-semibold text-[11px] uppercase tracking-wider border-b border-[#60A5FA]/15">
              <tr>
                <th className="py-3 pl-4 pr-2 text-center w-10">#</th>
                <th className="py-3 px-2 sm:px-4">Equipe</th>
                <th className="py-3 px-2 text-center">J</th>
                <th className="py-3 px-2 text-center hidden sm:table-cell">V</th>
                <th className="py-3 px-2 text-center hidden sm:table-cell">VP</th>
                <th className="py-3 px-2 text-center hidden sm:table-cell">DP</th>
                <th className="py-3 px-2 text-center hidden sm:table-cell">D</th>
                <th className="py-3 px-2 text-center hidden md:table-cell">GP</th>
                <th className="py-3 px-2 text-center hidden md:table-cell">GC</th>
                <th className="py-3 px-2 text-center">SG</th>
                <th className="py-3 px-3 sm:px-4 text-center font-bold text-white">PTS</th>
                <th className="py-3 pr-3 pl-1 text-center sm:hidden w-8"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#60A5FA]/10">
              {grupos[grupoAtivo]?.map(eq => {
                const classificado = eq.classificado;
                const expandido = detalhesExpandidos === eq.equipeId;

                return (
                  <Fragment key={eq.equipeId}>
                    <tr
                      className={`hover:bg-[#13264A]/60 transition-colors ${
                        classificado ? 'bg-[#60A5FA]/[0.05]' : ''
                      }`}
                    >
                      {/* Posição */}
                      <td className="py-3.5 pl-4 pr-2 text-center">
                        <span
                          className={`w-6 h-6 rounded-md inline-flex items-center justify-center font-display font-extrabold text-sm tabular-nums ${
                            classificado
                              ? 'bg-[#FFD60A] text-[#060D1A]'
                              : 'text-[#93B4E8]'
                          }`}
                        >
                          {eq.posicao}
                        </span>
                      </td>

                      {/* Equipe */}
                      <td className="py-3.5 px-2 sm:px-4">
                        <Link
                          href={`/equipes/${eq.slug}`}
                          className="flex items-center gap-2.5 sm:gap-3 group"
                        >
                          <div className="w-7 h-7 flex items-center justify-center flex-shrink-0">
                            {eq.escudoUrl ? (
                              <img
                                src={eq.escudoUrl}
                                alt={eq.nome}
                                className="w-7 h-7 object-contain"
                              />
                            ) : (
                              <span className="text-[10px] font-bold text-white">
                                {eq.nomeCurto.substring(0, 2).toUpperCase()}
                              </span>
                            )}
                          </div>
                          <span className="font-semibold text-white group-hover:text-[#FFD60A] transition-colors truncate">
                            {eq.nome}
                          </span>
                        </Link>
                      </td>

                      {/* J */}
                      <td className="py-3.5 px-2 text-center text-[#D7E3F5] tabular-nums">
                        {eq.jogos}
                      </td>

                      {/* V, VP, DP, D */}
                      <td className="py-3.5 px-2 text-center text-[#D7E3F5] tabular-nums hidden sm:table-cell">
                        {eq.vitorias}
                      </td>
                      <td className="py-3.5 px-2 text-center text-[#FFD60A] tabular-nums hidden sm:table-cell">
                        {eq.vitoriasPenaltis}
                      </td>
                      <td className="py-3.5 px-2 text-center text-[#C7D9F4] tabular-nums hidden sm:table-cell">
                        {eq.derrotasPenaltis}
                      </td>
                      <td className="py-3.5 px-2 text-center text-[#93B4E8] tabular-nums hidden sm:table-cell">
                        {eq.derrotas}
                      </td>

                      {/* GP, GC */}
                      <td className="py-3.5 px-2 text-center text-[#D7E3F5] tabular-nums hidden md:table-cell">
                        {eq.golsPro}
                      </td>
                      <td className="py-3.5 px-2 text-center text-[#93B4E8] tabular-nums hidden md:table-cell">
                        {eq.golsContra}
                      </td>

                      {/* SG */}
                      <td className="py-3.5 px-2 text-center font-semibold tabular-nums">
                        <span
                          className={
                            eq.saldoGols > 0
                              ? 'text-[#30D158]'
                              : eq.saldoGols < 0
                                ? 'text-[#FF453A]'
                                : 'text-[#93B4E8]'
                          }
                        >
                          {eq.saldoGols > 0 ? `+${eq.saldoGols}` : eq.saldoGols}
                        </span>
                      </td>

                      {/* PTS */}
                      <td className="py-3.5 px-3 sm:px-4 text-center">
                        <span className="font-display text-lg font-extrabold text-white tabular-nums">
                          {eq.pontos}
                        </span>
                      </td>

                      {/* Toggle Mobile */}
                      <td className="py-3.5 pr-3 pl-1 text-center sm:hidden">
                        <button
                          type="button"
                          onClick={() => toggleDetalhe(eq.equipeId)}
                          aria-label={`Ver detalhes de ${eq.nome}`}
                          className="p-1.5 rounded-lg text-[#93B4E8] hover:text-white"
                        >
                          {expandido ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>
                      </td>
                    </tr>

                    {/* Detalhes Expandidos Mobile */}
                    {expandido && (
                      <tr className="bg-[#0A162C]/80 sm:hidden">
                        <td colSpan={6} className="px-4 py-3 border-b border-[#60A5FA]/10">
                          <div className="grid grid-cols-3 gap-2 text-center text-xs">
                            <div className="py-1.5">
                              <span className="text-[#93B4E8] text-[10px] uppercase tracking-wider block">
                                Vitórias
                              </span>
                              <span className="font-bold text-white tabular-nums">
                                {eq.vitorias}
                                {eq.vitoriasPenaltis > 0 ? ` (+${eq.vitoriasPenaltis} PK)` : ''}
                              </span>
                            </div>
                            <div className="py-1.5 border-x border-[#60A5FA]/15">
                              <span className="text-[#93B4E8] text-[10px] uppercase tracking-wider block">
                                Derrotas
                              </span>
                              <span className="font-bold text-white tabular-nums">
                                {eq.derrotas}
                                {eq.derrotasPenaltis > 0 ? ` (+${eq.derrotasPenaltis} PK)` : ''}
                              </span>
                            </div>
                            <div className="py-1.5">
                              <span className="text-[#93B4E8] text-[10px] uppercase tracking-wider block">
                                Gols (GP/GC)
                              </span>
                              <span className="font-bold text-white tabular-nums">
                                {eq.golsPro} / {eq.golsContra}
                              </span>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="px-5 sm:px-6 py-3 bg-[#0A162C]/50 border-t border-[#60A5FA]/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#93B4E8]">
          <span>Vitória: 3 pts • Vitória nos pênaltis: 2 pts • Derrota nos pênaltis: 1 pt</span>
          <span className="sm:hidden">Toque na seta para ver GP/GC</span>
        </div>
      </div>
    </div>
  );
}
