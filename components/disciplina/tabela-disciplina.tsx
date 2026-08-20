import { ShieldAlert } from 'lucide-react';

interface Props {
  suspensoes: any[];
  cartoes: any[];
}

export function TabelaDisciplina({ suspensoes, cartoes }: Props) {
  return (
    <div className="space-y-8">
      {/* Seção 1: Suspensos */}
      <div>
        <div className="flex items-center space-x-2 mb-4">
          <ShieldAlert className="w-5 h-5 text-[#FF453A]" />
          <h2 className="text-xl font-bold text-white tracking-tight-apple">Suspensos para a Próxima Partida</h2>
        </div>

        {suspensoes.length === 0 ? (
          <div className="bg-[#121215]/80 border border-white/[0.08] rounded-3xl p-8 text-center text-[#86868B] text-sm">
            Nenhum atleta suspenso no momento.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {suspensoes.map(s => {
              const atleta = s.atleta;
              const equipe = s.cartaoOrigem.equipe;
              const partidaCumprimento = s.partidaCumprimento;

              return (
                <div key={s.id} className="bg-[#FF453A]/[0.04] border border-[#FF453A]/20 rounded-3xl p-5 flex items-start justify-between backdrop-blur-md shadow-lg">
                  <div className="flex items-start space-x-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-[#FF453A]/10 border border-[#FF453A]/20 flex items-center justify-center font-bold text-sm flex-shrink-0">
                      🟥
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base tracking-tight-apple">{atleta?.nome}</h4>
                      <p className="text-xs text-[#FF453A] font-semibold">{equipe?.nome}</p>
                      <div className="mt-2 text-xs text-[#86868B]">
                        <span>Motivo:</span> Expulsão (Cartão Vermelho)
                      </div>
                      {partidaCumprimento && (
                        <div className="mt-1 text-xs text-[#0A84FF] font-medium">
                          Cumpre em: {partidaCumprimento.equipeCasa?.nomeCurto} x {partidaCumprimento.equipeVisitante?.nomeCurto}
                        </div>
                      )}
                    </div>
                  </div>

                  <span className="bg-[#FF453A] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    Suspenso
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Seção 2: Histórico Recente de Cartões */}
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight-apple mb-4">Histórico Recente</h2>
        <div className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl overflow-hidden shadow-lg">
          <div className="divide-y divide-white/[0.04]">
            {cartoes.slice(0, 15).map(c => (
              <div key={c.id} className="px-6 py-3.5 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center space-x-3.5">
                  <span className="text-base">{c.tipo === 'VERMELHO' ? '🟥' : '🟨'}</span>
                  <div>
                    <span className="font-semibold text-white text-sm block tracking-tight-apple">{c.atleta?.nome}</span>
                    <span className="text-xs text-[#86868B]">{c.equipe?.nome}</span>
                  </div>
                </div>
                <span className="text-xs text-[#545458] font-medium">
                  {c.minuto ? `${c.minuto}'` : 'Tempo Normal'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
