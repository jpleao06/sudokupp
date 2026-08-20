import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface CardPartidaProps {
  id: string;
  fase: string;
  grupo?: string | null;
  equipeCasa: { id: string; nome: string; nomeCurto: string; escudoUrl?: string | null };
  equipeVisitante: { id: string; nome: string; nomeCurto: string; escudoUrl?: string | null };
  placarCasa?: number | null;
  placarVisitante?: number | null;
  houvePenaltis?: boolean;
  penaltisCasa?: number | null;
  penaltisVisitante?: number | null;
  vencedorId?: string | null;
  status: 'AGENDADA' | 'EM_ANDAMENTO' | 'ENCERRADA' | 'ADIADA' | 'CANCELADA';
  dataHora: string | Date;
  local?: string | null;
}

export function CardPartida({
  id,
  fase,
  grupo,
  equipeCasa,
  equipeVisitante,
  placarCasa,
  placarVisitante,
  houvePenaltis,
  penaltisCasa,
  penaltisVisitante,
  vencedorId,
  status,
  dataHora,
  local,
}: CardPartidaProps) {
  const data = new Date(dataHora);
  
  // Formatação garantida no fuso de Brasília (America/Sao_Paulo)
  const dataFormatada = data.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    timeZone: 'America/Sao_Paulo',
  }).replace('.', '');
  
  const horaFormatada = data.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Sao_Paulo',
  });

  const casaVenceu = vencedorId === equipeCasa.id;
  const visitanteVenceu = vencedorId === equipeVisitante.id;

  const renderBadgeStatus = () => {
    switch (status) {
      case 'EM_ANDAMENTO':
        return (
          <span className="inline-flex items-center space-x-1.5 bg-[#FF453A]/10 text-[#FF453A] border border-[#FF453A]/20 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF453A] animate-pulse"></span>
            <span>Ao Vivo</span>
          </span>
        );
      case 'ENCERRADA':
        return (
          <span className="bg-white/[0.06] text-[#A1A1A6] border border-white/[0.08] text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
            Encerrado
          </span>
        );
      case 'ADIADA':
        return (
          <span className="bg-[#FF9F0A]/10 text-[#FF9F0A] border border-[#FF9F0A]/20 text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
            Adiado
          </span>
        );
      default:
        return (
          <span className="bg-white/[0.06] text-white text-[11px] font-semibold flex items-center space-x-1 px-2.5 py-0.5 rounded-full border border-white/[0.08]">
            <span>{dataFormatada} • {horaFormatada}</span>
          </span>
        );
    }
  };

  const formatarFaseTexto = () => {
    if (fase === 'GRUPOS' && grupo) return `Grupo ${grupo}`;
    if (fase === 'QUARTAS') return 'Quartas de Final';
    if (fase === 'SEMIFINAL') return 'Semifinal';
    if (fase === 'FINAL') return 'Grande Final';
    return fase;
  };

  return (
    <Link
      href={`/jogos/${id}`}
      className="block bg-[#121215]/90 hover:bg-[#18181D] border border-white/[0.08] hover:border-white/[0.18] rounded-3xl p-5 transition-all duration-200 group relative shadow-lg shadow-black/40"
    >
      {/* Header do Card: Fase e Badge com Dia/Horário exato */}
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 mb-4">
        <span className="text-xs font-bold text-white tracking-tight-apple">
          {formatarFaseTexto()}
        </span>
        {renderBadgeStatus()}
      </div>

      {/* Confronto Apple Sports Style */}
      <div className="space-y-3">
        {/* Linha Time Casa */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 truncate">
            <div className="w-8 h-8 flex items-center justify-center font-bold text-white text-xs flex-shrink-0">
              {equipeCasa.escudoUrl ? (
                <img src={equipeCasa.escudoUrl} alt={equipeCasa.nome} className="w-8 h-8 object-contain" />
              ) : (
                <div className="w-8 h-8 rounded-2xl bg-white/[0.06] border border-white/[0.1] flex items-center justify-center">
                  <span>{equipeCasa.nomeCurto.substring(0, 2).toUpperCase()}</span>
                </div>
              )}
            </div>
            <span className={`text-sm font-semibold tracking-tight-apple truncate ${casaVenceu ? 'text-white font-bold' : 'text-[#D1D1D6]'}`}>
              {equipeCasa.nome}
            </span>
          </div>

          <div className="flex items-center space-x-2 pl-2">
            {status === 'ENCERRADA' || status === 'EM_ANDAMENTO' ? (
              <div className="flex items-center space-x-1.5">
                {houvePenaltis && (
                  <span className="text-[11px] font-semibold text-[#FFD60A] bg-[#FFD60A]/10 px-1.5 py-0.5 rounded-md">
                    ({penaltisCasa})
                  </span>
                )}
                <span className={`text-xl font-bold tracking-tight-apple w-6 text-right ${casaVenceu ? 'text-white' : 'text-[#86868B]'}`}>
                  {placarCasa ?? 0}
                </span>
              </div>
            ) : (
              <span className="text-xs text-[#545458] font-medium">-</span>
            )}
          </div>
        </div>

        {/* Linha Time Visitante */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 truncate">
            <div className="w-8 h-8 flex items-center justify-center font-bold text-white text-xs flex-shrink-0">
              {equipeVisitante.escudoUrl ? (
                <img src={equipeVisitante.escudoUrl} alt={equipeVisitante.nome} className="w-8 h-8 object-contain" />
              ) : (
                <div className="w-8 h-8 rounded-2xl bg-white/[0.06] border border-white/[0.1] flex items-center justify-center">
                  <span>{equipeVisitante.nomeCurto.substring(0, 2).toUpperCase()}</span>
                </div>
              )}
            </div>
            <span className={`text-sm font-semibold tracking-tight-apple truncate ${visitanteVenceu ? 'text-white font-bold' : 'text-[#D1D1D6]'}`}>
              {equipeVisitante.nome}
            </span>
          </div>

          <div className="flex items-center space-x-2 pl-2">
            {status === 'ENCERRADA' || status === 'EM_ANDAMENTO' ? (
              <div className="flex items-center space-x-1.5">
                {houvePenaltis && (
                  <span className="text-[11px] font-semibold text-[#FFD60A] bg-[#FFD60A]/10 px-1.5 py-0.5 rounded-md">
                    ({penaltisVisitante})
                  </span>
                )}
                <span className={`text-xl font-bold tracking-tight-apple w-6 text-right ${visitanteVenceu ? 'text-white' : 'text-[#86868B]'}`}>
                  {placarVisitante ?? 0}
                </span>
              </div>
            ) : (
              <span className="text-xs text-[#545458] font-medium">-</span>
            )}
          </div>
        </div>
      </div>

      {/* Footer do Card */}
      <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-[#86868B]">
        <span className="truncate">{local || 'Quadra Poliesportiva SQSW 101'}</span>
        <div className="flex items-center space-x-0.5 text-[#0A84FF] font-medium group-hover:translate-x-0.5 transition-transform">
          <span>Detalhes</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </Link>
  );
}
