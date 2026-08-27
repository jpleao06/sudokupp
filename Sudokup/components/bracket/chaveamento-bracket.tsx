'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Trophy, Award, Sparkles, Star } from 'lucide-react';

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
  const [faseMobile, setFaseMobile] = useState<'QUARTAS' | 'SEMIFINAL' | 'FINAL'>('FINAL');

  const campeao = final?.vencedorId
    ? final.vencedorId === final.equipeCasa?.id
      ? final.equipeCasa
      : final.equipeVisitante
    : null;

  const renderConfrontoCard = (match?: MatchBracket | null, labelDefinicao?: string, isFinal?: boolean) => {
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
        className={`block rounded-2xl p-3.5 shadow-lg transition-all group relative overflow-hidden ${
          isFinal
            ? 'bg-gradient-to-b from-[#121215] to-[#1a1708] border-2 border-[#FFD60A]/40 hover:border-[#FFD60A]/70 shadow-yellow-500/10'
            : 'bg-[#121215]/90 hover:bg-[#18181D] border border-white/[0.08] hover:border-white/[0.18]'
        }`}
      >
        <div className="flex items-center justify-between text-[11px] font-semibold border-b border-white/[0.06] pb-2 mb-2">
          <span className={isFinal ? 'text-[#FFD60A] font-bold flex items-center space-x-1' : 'text-[#86868B]'}>
            {isFinal && <Trophy className="w-3.5 h-3.5" />}
            <span>{match.chaveIdentificador || labelDefinicao}</span>
          </span>
          <span className={match.status === 'ENCERRADA' ? 'text-[#86868B] text-[10px] font-medium' : 'text-[#30D158] text-[10px] font-semibold'}>
            {match.status === 'ENCERRADA' ? 'Encerrado' : 'Agendado'}
          </span>
        </div>

        {/* Equipe Casa */}
        <div
          className={`flex items-center justify-between py-1.5 px-2.5 rounded-xl transition-colors ${
            casaVenceu
              ? isFinal
                ? 'bg-[#FFD60A]/15 text-[#FFD60A] font-bold border border-[#FFD60A]/30'
                : 'bg-white/[0.08] text-white font-bold'
              : 'text-[#D1D1D6]'
          }`}
        >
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
            {casaVenceu && isFinal && (
              <span className="text-[9px] bg-[#FFD60A] text-black font-black px-1.5 py-0.2 rounded">CAMPEÃO</span>
            )}
          </div>
          <div className="flex items-center space-x-1.5 ml-2">
            {match.houvePenaltis && match.penaltisCasa != null && (
              <span className="text-[10px] text-[#FFD60A] font-bold bg-[#FFD60A]/10 px-1 py-0.5 rounded">
                ({match.penaltisCasa} PK)
              </span>
            )}
            <span className={`text-xs font-black ${casaVenceu ? (isFinal ? 'text-[#FFD60A]' : 'text-white') : 'text-[#86868B]'}`}>
              {match.placarCasa ?? '-'}
            </span>
          </div>
        </div>

        {/* Equipe Visitante */}
        <div
          className={`flex items-center justify-between py-1.5 px-2.5 rounded-xl mt-1 transition-colors ${
            visitanteVenceu
              ? isFinal
                ? 'bg-[#FFD60A]/15 text-[#FFD60A] font-bold border border-[#FFD60A]/30'
                : 'bg-white/[0.08] text-white font-bold'
              : 'text-[#D1D1D6]'
          }`}
        >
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
            {visitanteVenceu && isFinal && (
              <span className="text-[9px] bg-[#FFD60A] text-black font-black px-1.5 py-0.2 rounded">CAMPEÃO</span>
            )}
          </div>
          <div className="flex items-center space-x-1.5 ml-2">
            {match.houvePenaltis && match.penaltisVisitante != null && (
              <span className="text-[10px] text-[#FFD60A] font-bold bg-[#FFD60A]/10 px-1 py-0.5 rounded">
                ({match.penaltisVisitante} PK)
              </span>
            )}
            <span className={`text-xs font-black ${visitanteVenceu ? (isFinal ? 'text-[#FFD60A]' : 'text-white') : 'text-[#86868B]'}`}>
              {match.placarVisitante ?? '-'}
            </span>
          </div>
        </div>
      </Link>
    );
  };

  return (
    <div className="space-y-8">
      {/* Banner de Destaque do Campeão Coroado */}
      {campeao && (
        <div className="bg-gradient-to-r from-[#FFD60A]/15 via-[#121215] to-[#FFD60A]/15 border border-[#FFD60A]/35 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-white/[0.08] border border-[#FFD60A]/30 p-2 flex items-center justify-center flex-shrink-0 shadow-lg">
              {campeao.escudoUrl ? (
                <img src={campeao.escudoUrl} alt={campeao.nome} className="w-full h-full object-contain" />
              ) : (
                <Trophy className="w-8 h-8 text-[#FFD60A]" />
              )}
            </div>
            <div>
              <div className="flex items-center space-x-1.5 text-[#FFD60A] text-xs font-black uppercase tracking-wider mb-0.5">
                <Star className="w-3.5 h-3.5 fill-[#FFD60A]" />
                <Star className="w-3.5 h-3.5 fill-[#FFD60A]" />
                <span>BICAMPEÃO DO SUDOKUP</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight-apple">
                {campeao.nome}
              </h2>
              <p className="text-xs text-[#86868B] mt-0.5">
                Campeão da 4ª Edição • Placar da Final: 3 × 1 sobre Mentirinhas FP
              </p>
            </div>
          </div>
          <Link
            href="/campeoes"
            className="bg-[#FFD60A] text-black font-bold text-xs px-5 py-2.5 rounded-full hover:bg-[#FFE033] transition-all shadow-md active:scale-95 flex items-center space-x-1.5 flex-shrink-0"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Ver no Hall dos Campeões</span>
          </Link>
        </div>
      )}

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
              faseMobile === 'FINAL' ? 'bg-[#FFD60A] text-black font-black shadow' : 'text-[#86868B]'
            }`}
          >
            Final 🏆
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
            <Trophy className="w-3.5 h-3.5 text-[#FFD60A]" />
            <span>GRANDE FINAL</span>
          </h3>
          {renderConfrontoCard(final, 'FINAL (Venc SF1 x Venc SF2)', true)}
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
            {renderConfrontoCard(final, 'FINAL (Venc SF1 x Venc SF2)', true)}
          </div>
        )}
      </div>
    </div>
  );
}

