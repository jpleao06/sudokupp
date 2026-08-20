'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Trophy } from 'lucide-react';

interface MatchBracket {
  id: string;
  chaveIdentificador?: string | null;
  equipeCasa: { id: string; nome: string; nomeCurto: string; escudoUrl?: string | null } | null;
  equipeVisitante: { id: string; nome: string; nomeCurto: string; escudoUrl?: string | null } | null;
  placarCasa?: number | null;
  placarVisitante?: number | null;
  houvePenaltis?: boolean;
  penaltisCasa?: number | null;
  penaltisVisitante?: number | null;
  vencedorId?: string | null;
  status: string;
}

interface Props {
  quartas: MatchBracket[];
  semifinal: MatchBracket[];
  final: MatchBracket | null;
}

export function ChaveamentoBracket({ quartas, semifinal, final }: Props) {
  const [faseMobile, setFaseMobile] = useState<'QUARTAS' | 'SEMIFINAL' | 'FINAL'>('QUARTAS');

  const renderConfrontoCard = (match?: MatchBracket | null, labelDefinicao?: string) => {
    if (!match || !match.equipeCasa || !match.equipeVisitante) {
      return (
        <div className="bg-[#121215]/80 border border-white/[0.06] rounded-2xl p-4 text-center text-[#545458] text-xs font-medium">
          <span className="block text-[11px] text-[#0A84FF] font-semibold mb-1">{labelDefinicao}</span>
          Aguardando classificados
        </div>
      );
    }

    const casaVenceu = match.vencedorId === match.equipeCasa.id;
    const visitanteVenceu = match.vencedorId === match.equipeVisitante.id;

    return (
      <Link
        href={`/jogos/${match.id}`}
        className="block bg-[#121215]/90 hover:bg-[#18181D] border border-white/[0.08] hover:border-white/[0.18] rounded-2xl p-3.5 shadow-md transition-all group"
      >
        <div className="flex items-center justify-between text-[11px] font-semibold text-[#86868B] border-b border-white/[0.06] pb-2 mb-2">
          <span>{match.chaveIdentificador || labelDefinicao}</span>
          <span className={match.status === 'ENCERRADA' ? 'text-[#86868B]' : 'text-[#30D158]'}>
            {match.status === 'ENCERRADA' ? 'Encerrado' : 'Agendado'}
          </span>
        </div>

        {/* Equipe Casa */}
        <div className={`flex items-center justify-between py-1.5 px-2.5 rounded-xl ${casaVenceu ? 'bg-white/[0.06] text-white font-bold' : 'text-[#D1D1D6]'}`}>
          <div className="flex items-center space-x-2 truncate">
            <div className="w-5 h-5 flex items-center justify-center text-[10px] font-bold overflow-hidden flex-shrink-0">
              {match.equipeCasa.escudoUrl ? (
                <img src={match.equipeCasa.escudoUrl} alt={match.equipeCasa.nome} className="w-5 h-5 object-contain" />
              ) : (
                <div className="w-5 h-5 rounded-lg bg-white/[0.06] flex items-center justify-center">
                  <span>{match.equipeCasa.nomeCurto.substring(0, 2).toUpperCase()}</span>
                </div>
              )}
            </div>
            <span className="text-xs truncate tracking-tight-apple">{match.equipeCasa.nome}</span>
          </div>
          <span className="text-xs font-bold ml-2">
            {match.placarCasa ?? '-'}
            {match.houvePenaltis && <span className="text-[10px] text-[#FFD60A] font-normal ml-1">({match.penaltisCasa})</span>}
          </span>
        </div>

        {/* Equipe Visitante */}
        <div className={`flex items-center justify-between py-1.5 px-2.5 rounded-xl mt-1 ${visitanteVenceu ? 'bg-white/[0.06] text-white font-bold' : 'text-[#D1D1D6]'}`}>
          <div className="flex items-center space-x-2 truncate">
            <div className="w-5 h-5 flex items-center justify-center text-[10px] font-bold overflow-hidden flex-shrink-0">
              {match.equipeVisitante.escudoUrl ? (
                <img src={match.equipeVisitante.escudoUrl} alt={match.equipeVisitante.nome} className="w-5 h-5 object-contain" />
              ) : (
                <div className="w-5 h-5 rounded-lg bg-white/[0.06] flex items-center justify-center">
                  <span>{match.equipeVisitante.nomeCurto.substring(0, 2).toUpperCase()}</span>
                </div>
              )}
            </div>
            <span className="text-xs truncate tracking-tight-apple">{match.equipeVisitante.nome}</span>
          </div>
          <span className="text-xs font-bold ml-2">
            {match.placarVisitante ?? '-'}
            {match.houvePenaltis && <span className="text-[10px] text-[#FFD60A] font-normal ml-1">({match.penaltisVisitante})</span>}
          </span>
        </div>
      </Link>
    );
  };

  return (
    <div className="space-y-6">
      {/* Mobile Segmented Control */}
      <div className="flex sm:hidden items-center justify-center">
        <div className="inline-flex bg-white/[0.06] p-1 rounded-2xl border border-white/[0.08] w-full max-w-xs">
          <button
            onClick={() => setFaseMobile('QUARTAS')}
            className={`flex-1 py-1.5 rounded-xl text-xs font-semibold tracking-tight-apple transition-all ${
              faseMobile === 'QUARTAS' ? 'bg-white text-black font-bold shadow' : 'text-[#86868B]'
            }`}
          >
            Quartas
          </button>
          <button
            onClick={() => setFaseMobile('SEMIFINAL')}
            className={`flex-1 py-1.5 rounded-xl text-xs font-semibold tracking-tight-apple transition-all ${
              faseMobile === 'SEMIFINAL' ? 'bg-white text-black font-bold shadow' : 'text-[#86868B]'
            }`}
          >
            Semifinais
          </button>
          <button
            onClick={() => setFaseMobile('FINAL')}
            className={`flex-1 py-1.5 rounded-xl text-xs font-semibold tracking-tight-apple transition-all ${
              faseMobile === 'FINAL' ? 'bg-white text-black font-bold shadow' : 'text-[#86868B]'
            }`}
          >
            Final
          </button>
        </div>
      </div>

      {/* Desktop Grid */}
      <div className="hidden sm:grid grid-cols-3 gap-6 items-center">
        <div className="space-y-4">
          <h3 className="font-bold text-xs text-center text-[#86868B] uppercase tracking-wider mb-2">QUARTAS DE FINAL</h3>
          {renderConfrontoCard(quartas.find(q => q.chaveIdentificador === 'QF1'), 'QF1 (1ºA x 2ºB)')}
          {renderConfrontoCard(quartas.find(q => q.chaveIdentificador === 'QF2'), 'QF2 (1ºC x 2ºD)')}
          {renderConfrontoCard(quartas.find(q => q.chaveIdentificador === 'QF3'), 'QF3 (1ºB x 2ºA)')}
          {renderConfrontoCard(quartas.find(q => q.chaveIdentificador === 'QF4'), 'QF4 (1ºD x 2ºC)')}
        </div>

        <div className="space-y-12">
          <h3 className="font-bold text-xs text-center text-[#0A84FF] uppercase tracking-wider mb-2">SEMIFINAIS</h3>
          {renderConfrontoCard(semifinal.find(s => s.chaveIdentificador === 'SF1'), 'SF1 (Venc QF1 x Venc QF2)')}
          {renderConfrontoCard(semifinal.find(s => s.chaveIdentificador === 'SF2'), 'SF2 (Venc QF3 x Venc QF4)')}
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-xs text-center text-[#FFD60A] uppercase tracking-wider mb-2 flex items-center justify-center space-x-1">
            <Trophy className="w-3.5 h-3.5" />
            <span>GRANDE FINAL</span>
          </h3>
          {renderConfrontoCard(final, 'FINAL (Venc SF1 x Venc SF2)')}
        </div>
      </div>

      {/* Mobile View */}
      <div className="sm:hidden space-y-4">
        {faseMobile === 'QUARTAS' && (
          <div className="space-y-3">
            {renderConfrontoCard(quartas.find(q => q.chaveIdentificador === 'QF1'), 'QF1 (1ºA x 2ºB)')}
            {renderConfrontoCard(quartas.find(q => q.chaveIdentificador === 'QF2'), 'QF2 (1ºC x 2ºD)')}
            {renderConfrontoCard(quartas.find(q => q.chaveIdentificador === 'QF3'), 'QF3 (1ºB x 2ºA)')}
            {renderConfrontoCard(quartas.find(q => q.chaveIdentificador === 'QF4'), 'QF4 (1ºD x 2ºC)')}
          </div>
        )}

        {faseMobile === 'SEMIFINAL' && (
          <div className="space-y-3">
            {renderConfrontoCard(semifinal.find(s => s.chaveIdentificador === 'SF1'), 'SF1 (Venc QF1 x Venc QF2)')}
            {renderConfrontoCard(semifinal.find(s => s.chaveIdentificador === 'SF2'), 'SF2 (Venc QF3 x Venc QF4)')}
          </div>
        )}

        {faseMobile === 'FINAL' && (
          <div className="space-y-3">
            {renderConfrontoCard(final, 'FINAL (Venc SF1 x Venc SF2)')}
          </div>
        )}
      </div>
    </div>
  );
}
