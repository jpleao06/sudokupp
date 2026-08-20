import { obterPartidaPorId } from '@/services/partidas-service';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, MapPin, Calendar, Clock, Trophy } from 'lucide-react';

export const revalidate = 5;

export default async function DetalhePartidaPage({ params }: { params: { id: string } }) {
  const partida = await obterPartidaPorId(params.id);

  if (!partida) {
    notFound();
  }

  const data = new Date(partida.dataHora);
  const dataFormatada = data.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Sao_Paulo',
  });
  
  const horaFormatada = data.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Sao_Paulo',
  });

  const casaVenceu = partida.vencedorId === partida.equipeCasaId;
  const visitanteVenceu = partida.vencedorId === partida.equipeVisitanteId;

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header com botão voltar e botão Lançar Súmula */}
      <div className="flex items-center justify-between">
        <Link href="/jogos" className="inline-flex items-center space-x-1.5 text-[#86868B] hover:text-white text-xs font-semibold">
          <ArrowLeft className="w-4 h-4" />
          <span>Tabela de Jogos</span>
        </Link>
        <Link
          href={`/admin/partidas/${partida.id}/resultado`}
          className="inline-flex items-center space-x-1.5 bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-bold px-4 py-2 rounded-full shadow-md shadow-blue-500/20 active:scale-95 transition-all"
        >
          <span>⚡ Lançar / Atualizar Súmula</span>
        </Link>
      </div>

      {/* Header Placar Apple Style */}
      <div className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
        <div className="flex items-center justify-between text-xs font-semibold text-[#86868B] border-b border-white/[0.06] pb-3">
          <span>{partida.fase === 'GRUPOS' ? `Grupo ${partida.grupo}` : partida.fase}</span>
          <span className="bg-white/[0.06] text-[#D1D1D6] px-3 py-1 rounded-full text-[11px] font-medium border border-white/[0.08]">
            {partida.status === 'ENCERRADA' ? 'Encerrado' : partida.status}
          </span>
        </div>

        {/* Confronto */}
        <div className="grid grid-cols-7 items-center gap-4 text-center">
          {/* Casa */}
          <div className="col-span-3 flex flex-col items-center space-y-2">
            <div className="w-20 h-20 flex items-center justify-center font-bold text-white text-lg">
              {partida.equipeCasa.escudoUrl ? (
                <img src={partida.equipeCasa.escudoUrl} alt={partida.equipeCasa.nome} className="w-20 h-20 max-w-full max-h-full object-contain drop-shadow-lg" />
              ) : (
                <div className="w-16 h-16 rounded-3xl bg-white/[0.06] border border-white/[0.1] flex items-center justify-center shadow-md">
                  <span>{partida.equipeCasa.nomeCurto.substring(0, 2).toUpperCase()}</span>
                </div>
              )}
            </div>
            <h2 className={`font-bold text-sm sm:text-base tracking-tight-apple ${casaVenceu ? 'text-white' : 'text-[#A1A1A6]'}`}>
              {partida.equipeCasa.nome}
            </h2>
          </div>

          {/* Placar */}
          <div className="col-span-1 flex flex-col items-center">
            {partida.status === 'ENCERRADA' || partida.status === 'EM_ANDAMENTO' ? (
              <div className="flex flex-col items-center">
                <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight-apple flex items-center space-x-2">
                  <span className={casaVenceu ? 'text-white' : 'text-[#86868B]'}>{partida.placarCasa ?? 0}</span>
                  <span className="text-[#545458] text-lg">-</span>
                  <span className={visitanteVenceu ? 'text-white' : 'text-[#86868B]'}>{partida.placarVisitante ?? 0}</span>
                </div>
                {partida.houvePenaltis && (
                  <span className="text-[11px] font-semibold text-[#FFD60A] mt-1 bg-[#FFD60A]/10 px-2 py-0.5 rounded-md">
                    ({partida.penaltisCasa}) x ({partida.penaltisVisitante}) PK
                  </span>
                )}
              </div>
            ) : (
              <span className="text-[#545458] font-bold text-sm">VS</span>
            )}
          </div>

          {/* Visitante */}
          <div className="col-span-3 flex flex-col items-center space-y-2">
            <div className="w-20 h-20 flex items-center justify-center font-bold text-white text-lg">
              {partida.equipeVisitante.escudoUrl ? (
                <img src={partida.equipeVisitante.escudoUrl} alt={partida.equipeVisitante.nome} className="w-20 h-20 max-w-full max-h-full object-contain drop-shadow-lg" />
              ) : (
                <div className="w-16 h-16 rounded-3xl bg-white/[0.06] border border-white/[0.1] flex items-center justify-center shadow-md">
                  <span>{partida.equipeVisitante.nomeCurto.substring(0, 2).toUpperCase()}</span>
                </div>
              )}
            </div>
            <h2 className={`font-bold text-sm sm:text-base tracking-tight-apple ${visitanteVenceu ? 'text-white' : 'text-[#A1A1A6]'}`}>
              {partida.equipeVisitante.nome}
            </h2>
          </div>
        </div>

        {/* Metadados */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#86868B] pt-4 border-t border-white/[0.06]">
          <div className="flex items-center space-x-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>{dataFormatada}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{horaFormatada}</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>{partida.local || 'Quadra Poliesportiva SQSW 101'}</span>
          </div>
        </div>
      </div>

      {/* Súmula: Gols e Cartões */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Gols */}
        <div className="bg-[#121215]/80 border border-white/[0.08] rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="font-semibold text-white text-sm border-b border-white/[0.06] pb-3 flex items-center space-x-2">
            <Trophy className="w-4 h-4 text-[#FFD60A]" />
            <span>Gols Marcados</span>
          </h3>

          {partida.gols.length === 0 ? (
            <p className="text-xs text-[#86868B] text-center py-4">Nenhum gol registrado.</p>
          ) : (
            <div className="space-y-2">
              {partida.gols.map((g: any) => (
                <div key={g.id} className="flex items-center justify-between bg-white/[0.02] p-3 rounded-2xl border border-white/[0.04]">
                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-semibold text-[#FFD60A] bg-[#FFD60A]/10 px-2 py-0.5 rounded-md">
                      {g.minuto ? `${g.minuto}'` : '⚽'}
                    </span>
                    <div>
                      <span className="font-medium text-white text-sm block tracking-tight-apple">{g.atleta?.nome}</span>
                      <span className="text-[11px] text-[#86868B]">{g.equipe?.nome}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cartões */}
        <div className="bg-[#121215]/80 border border-white/[0.08] rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="font-semibold text-white text-sm border-b border-white/[0.06] pb-3">Cartões</h3>

          {partida.cartoes.length === 0 ? (
            <p className="text-xs text-[#86868B] text-center py-4">Nenhum cartão registrado.</p>
          ) : (
            <div className="space-y-2">
              {partida.cartoes.map((c: any) => (
                <div key={c.id} className="flex items-center justify-between bg-white/[0.02] p-3 rounded-2xl border border-white/[0.04]">
                  <div className="flex items-center space-x-3">
                    <span className="text-base">{c.tipo === 'VERMELHO' ? '🟥' : '🟨'}</span>
                    <div>
                      <span className="font-medium text-white text-sm block tracking-tight-apple">{c.atleta?.nome}</span>
                      <span className="text-[11px] text-[#86868B]">{c.equipe?.nome}</span>
                    </div>
                  </div>
                  <span className="text-xs text-[#545458] font-medium">{c.minuto ? `${c.minuto}'` : ''}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
