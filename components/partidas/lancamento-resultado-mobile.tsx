'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { salvarResultadoAction } from '@/actions/partidas-actions';
import { Save, ArrowLeft, CheckCircle2, AlertCircle, Trophy, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface AtletaData {
  id: string;
  nome: string;
  numeroCamisa?: number | null;
  gols?: Array<{ id: string; partidaId: string }>;
  cartoes?: Array<{ id: string; tipo: string; partidaId: string }>;
  suspensoes?: Array<{ id: string; status: string; partidaOrigemId: string; partidaCumprimentoId?: string | null }>;
}

interface Props {
  partida: any;
}

export function LancamentoResultadoMobile({ partida }: Props) {
  const router = useRouter();

  const [placarCasa, setPlacarCasa] = useState<number>(partida.placarCasa ?? 0);
  const [placarVisitante, setPlacarVisitante] = useState<number>(partida.placarVisitante ?? 0);
  const [houvePenaltis, setHouvePenaltis] = useState<boolean>(partida.houvePenaltis ?? false);
  const [penaltisCasa, setPenaltisCasa] = useState<number>(partida.penaltisCasa ?? 0);
  const [penaltisVisitante, setPenaltisVisitante] = useState<number>(partida.penaltisVisitante ?? 0);

  const [abaAtiva, setAbaAtiva] = useState<'CASA' | 'VISITANTE'>('CASA');

  const [gols, setGols] = useState<Array<{ id?: string; equipeId: string; atletaId: string; minuto?: number }>>(
    partida.gols.map((g: any) => ({
      id: g.id,
      equipeId: g.equipeId,
      atletaId: g.atletaId,
      minuto: g.minuto,
    }))
  );

  const [cartoes, setCartoes] = useState<Array<{ id?: string; equipeId: string; atletaId: string; tipo: 'AMARELO' | 'VERMELHO'; minuto?: number }>>(
    partida.cartoes.map((c: any) => ({
      id: c.id,
      equipeId: c.equipeId,
      atletaId: c.atletaId,
      tipo: c.tipo,
      minuto: c.minuto,
    }))
  );

  const [carregando, setCarregando] = useState(false);
  const [mensagemErro, setMensagemErro] = useState<string | null>(null);
  const [mensagemSucesso, setMensagemSucesso] = useState<string | null>(null);

  const empatado = placarCasa === placarVisitante;

  const atletasCasa: AtletaData[] = partida.equipeCasa.participacoes?.[0]?.atletas || [];
  const atletasVisitante: AtletaData[] = partida.equipeVisitante.participacoes?.[0]?.atletas || [];

  // Calcular gols acumulados no torneio
  const obterGolsAcumuladosTorneio = (atleta: AtletaData) => {
    if (!atleta.gols) return 0;
    const golsOutrasPartidas = atleta.gols.filter(g => g.partidaId !== partida.id).length;
    const golsNestaPartida = gols.filter(g => g.atletaId === atleta.id).length;
    return golsOutrasPartidas + golsNestaPartida;
  };

  // Verificar se o atleta está suspenso
  const estaSuspenso = (atleta: AtletaData) => {
    if (!atleta.suspensoes) return false;
    return atleta.suspensoes.some(
      s => s.status === 'PENDENTE' && s.partidaOrigemId !== partida.id
    );
  };
  const alternarCartaoAtleta = (
  atletaId: string,
  equipeId: string,
  tipo: 'AMARELO' | 'VERMELHO'
) => {
  setCartoes((cartoesAtuais) =>
    cartoesAtuais.filter(
      (cartao) =>
        !(
          cartao.atletaId === atletaId &&
          cartao.equipeId === equipeId &&
          cartao.tipo === tipo
        )
    )
  );
};

  // Ações de Gols do Jogador
  const adicionarGolAtleta = (atletaId: string, equipeId: string) => {
    setGols(prev => [...prev, { equipeId, atletaId, minuto: undefined }]);
    if (equipeId === partida.equipeCasaId) {
      setPlacarCasa(prev => prev + 1);
    } else {
      setPlacarVisitante(prev => prev + 1);
    }
  };

  const removerGolAtleta = (atletaId: string, equipeId: string) => {
    const index = gols.map(g => g.atletaId).lastIndexOf(atletaId);
    if (index !== -1) {
      setGols(prev => prev.filter((_, i) => i !== index));
      if (equipeId === partida.equipeCasaId) {
        setPlacarCasa(prev => Math.max(0, prev - 1));
      } else {
        setPlacarVisitante(prev => Math.max(0, prev - 1));
      }
    }
  };

  // Ações de Cartões do Jogador com automação: 2 Amarelos = 1 Vermelho
  const aplicarCartaoAmarelo = (atletaId: string, equipeId: string) => {
    const temAmarelo = cartoes.some(c => c.atletaId === atletaId && c.tipo === 'AMARELO');
    const temVermelho = cartoes.some(c => c.atletaId === atletaId && c.tipo === 'VERMELHO');

    if (temVermelho) {
      // Já está expulso
      return;
    }

    if (!temAmarelo) {
      // 1º Cartão Amarelo
      setCartoes(prev => [...prev, { equipeId, atletaId, tipo: 'AMARELO', minuto: undefined }]);
    } else {
      // 2º Cartão Amarelo -> Automaticamente converte em VERMELHO (Expulsão)
      setCartoes(prev => [
        ...prev.filter(c => c.atletaId !== atletaId),
        { equipeId, atletaId, tipo: 'VERMELHO', minuto: undefined },
      ]);
    }
  };

  const aplicarCartaoVermelhoDireto = (atletaId: string, equipeId: string) => {
    const temVermelho = cartoes.some(c => c.atletaId === atletaId && c.tipo === 'VERMELHO');
    if (temVermelho) {
      // Desfazer vermelho
      setCartoes(prev => prev.filter(c => c.atletaId !== atletaId));
    } else {
      // Aplicar vermelho direto (remove amarelos anteriores se houver)
      setCartoes(prev => [
        ...prev.filter(c => c.atletaId !== atletaId),
        { equipeId, atletaId, tipo: 'VERMELHO', minuto: undefined },
      ]);
    }
  };

  const limparCartoesAtleta = (atletaId: string) => {
    setCartoes(prev => prev.filter(c => c.atletaId !== atletaId));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCarregando(true);
    setMensagemErro(null);
    setMensagemSucesso(null);

    let finalHouvePenaltis = houvePenaltis;
    if (empatado) {
      finalHouvePenaltis = true;
      if (penaltisCasa === penaltisVisitante) {
        setMensagemErro('Em caso de empate no tempo normal, os pênaltis não podem terminar empatados. Defina o vencedor dos pênaltis.');
        setCarregando(false);
        return;
      }
    }

    const payload = {
      partidaId: partida.id,
      placarCasa,
      placarVisitante,
      houvePenaltis: finalHouvePenaltis,
      penaltisCasa: finalHouvePenaltis ? penaltisCasa : null,
      penaltisVisitante: finalHouvePenaltis ? penaltisVisitante : null,
      gols,
      cartoes,
    };

    const res = await salvarResultadoAction(payload);
    setCarregando(false);

    if (res.sucesso) {
      setMensagemSucesso('Resultado salvo com sucesso! Classificação e mata-mata sincronizados.');
      setTimeout(() => {
        router.push(`/jogos/${partida.id}`);
      }, 1200);
    } else {
      setMensagemErro(res.erro || 'Erro ao salvar resultado.');
    }
  };

  const renderListaJogadores = (timeId: string, listaAtletas: AtletaData[]) => {
    if (listaAtletas.length === 0) {
      return (
        <div className="text-center py-6 bg-white/[0.02] rounded-2xl border border-white/[0.06] text-xs text-[#86868B]">
          Nenhum atleta cadastrado nesta equipe ainda.
        </div>
      );
    }

    return (
      <div className="space-y-3">
        {listaAtletas.map(atleta => {
          const totalGolsTorneio = obterGolsAcumuladosTorneio(atleta);
          const golsNesteJogo = gols.filter(g => g.atletaId === atleta.id).length;
          const temAmarelo = cartoes.some(c => c.atletaId === atleta.id && c.tipo === 'AMARELO');
          const temVermelho = cartoes.some(c => c.atletaId === atleta.id && c.tipo === 'VERMELHO');
          const suspenso = estaSuspenso(atleta);

          return (
            <div
              key={atleta.id}
              className={`p-3.5 rounded-2xl border transition-all ${
                suspenso
                  ? 'bg-[#FF453A]/[0.05] border-[#FF453A]/30 opacity-75'
                  : temVermelho
                  ? 'bg-[#FF453A]/[0.08] border-[#FF453A]/40'
                  : temAmarelo
                  ? 'bg-[#FFD60A]/[0.06] border-[#FFD60A]/30'
                  : golsNesteJogo > 0
                  ? 'bg-[#30D158]/[0.06] border-[#30D158]/30'
                  : 'bg-white/[0.03] border-white/[0.06] hover:border-white/[0.12]'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {/* Info Jogador */}
                <div className="flex items-center space-x-2.5 min-w-0">
                  <span className="w-7 h-7 rounded-xl bg-white/[0.08] text-white font-bold text-xs flex items-center justify-center flex-shrink-0">
                    {atleta.numeroCamisa || '-'}
                  </span>
                  <div className="truncate">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-white text-sm tracking-tight-apple truncate block">
                        {atleta.nome}
                      </span>
                      {temVermelho && (
                        <span className="text-[#FF453A] font-bold text-[10px] bg-[#FF453A]/20 border border-[#FF453A]/30 px-2 py-0.5 rounded-full animate-pulse">
                          🟥 EXPULSO
                        </span>
                      )}
                      {temAmarelo && !temVermelho && (
                        <span className="text-[#FFD60A] font-bold text-[10px] bg-[#FFD60A]/20 border border-[#FFD60A]/30 px-2 py-0.5 rounded-full">
                          🟨 1º Amarelo
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-[11px] mt-0.5">
                      <span className="text-[#FFD60A] font-semibold flex items-center space-x-1">
                        <span>⚽ {totalGolsTorneio} no campeonato</span>
                      </span>
                      {suspenso && (
                        <span className="text-[#FF453A] font-bold text-[10px] bg-[#FF453A]/10 px-1.5 py-0.2 rounded">
                          ⛔ SUSPENSO (Jogo Anterior)
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Ações Rápidas */}
                <div className="flex items-center space-x-2 flex-shrink-0 self-end sm:self-center">
                  {/* Cartão Amarelo (com 2x = Vermelho) */}
                  {!temVermelho ? (
                    <button
                      type="button"
                      onClick={() => aplicarCartaoAmarelo(atleta.id, timeId)}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1 ${
                        temAmarelo
                          ? 'bg-[#FF9F0A] text-black shadow-md hover:bg-[#FF453A] hover:text-white'
                          : 'bg-white/[0.06] text-[#D1D1D6] hover:text-[#FFD60A] hover:bg-[#FFD60A]/10 border border-white/[0.08]'
                      }`}
                      title={temAmarelo ? 'Clique para aplicar o 2º Amarelo (vira Vermelho)' : '1º Cartão Amarelo'}
                    >
                      <span>🟨</span>
                      <span>{temAmarelo ? '+2º Amarelo (Vira 🟥)' : 'Amarelo'}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => limparCartoesAtleta(atleta.id)}
                      className="px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-[#FF453A]/20 hover:bg-[#FF453A]/30 text-[#FF453A] border border-[#FF453A]/30 transition-all"
                      title="Desfazer expulsão"
                    >
                      Desfazer 🟥
                    </button>
                  )}

                  {/* Cartão Vermelho Direto */}
                  {!temVermelho && (
                    <button
                      type="button"
                      onClick={() => aplicarCartaoVermelhoDireto(atleta.id, timeId)}
                      className="w-7 h-7 rounded-xl bg-white/[0.06] text-[#86868B] hover:text-[#FF453A] hover:bg-[#FF453A]/10 border border-white/[0.08] text-xs font-bold flex items-center justify-center transition-all"
                      title="Vermelho Direto"
                    >
                      🟥
                    </button>
                  )}

                  {/* Separador */}
                  <div className="w-[1px] h-6 bg-white/[0.1]"></div>

                  {/* Botão Remover Gol */}
                  {golsNesteJogo > 0 && (
                    <button
                      type="button"
                      onClick={() => removerGolAtleta(atleta.id, timeId)}
                      className="w-7 h-7 rounded-xl bg-[#FF453A]/10 hover:bg-[#FF453A]/20 text-[#FF453A] font-bold text-xs flex items-center justify-center transition-all"
                      title="Diminuir gol"
                    >
                      -
                    </button>
                  )}

                  {/* Botão Adicionar Gol */}
                  <button
                    type="button"
                    onClick={() => adicionarGolAtleta(atleta.id, timeId)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1 ${
                      golsNesteJogo > 0
                        ? 'bg-[#30D158] text-black shadow-md'
                        : 'bg-white text-black hover:bg-white/90 shadow'
                    }`}
                  >
                    <span>+⚽ Gol</span>
                    {golsNesteJogo > 0 && <span className="bg-black/20 px-1.5 py-0.2 rounded-md font-extrabold">({golsNesteJogo})</span>}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <Link href={`/jogos/${partida.id}`} className="inline-flex items-center space-x-1.5 text-[#86868B] hover:text-white text-xs font-semibold">
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar ao Jogo</span>
        </Link>
        <span className="text-[11px] text-[#30D158] font-bold bg-[#30D158]/10 px-3 py-1 rounded-full border border-[#30D158]/20 flex items-center space-x-1">
          <Sparkles className="w-3 h-3" />
          <span>Súmula em Tempo Real</span>
        </span>
      </div>

      {/* Alertas */}
      {mensagemErro && (
        <div className="p-4 bg-[#FF453A]/10 border border-[#FF453A]/30 rounded-2xl text-[#FF453A] text-xs font-medium flex items-center space-x-2.5">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{mensagemErro}</span>
        </div>
      )}
      {mensagemSucesso && (
        <div className="p-4 bg-[#30D158]/10 border border-[#30D158]/30 rounded-2xl text-[#30D158] text-xs font-medium flex items-center space-x-2.5">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          <span>{mensagemSucesso}</span>
        </div>
      )}

      {/* Placar Principal Apple Controller */}
      <div className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="grid grid-cols-7 items-center gap-2 text-center">
          {/* Casa */}
          <div className="col-span-3 flex flex-col items-center space-y-2">
            <div className="w-14 h-14 flex items-center justify-center font-bold text-white text-base">
              {partida.equipeCasa.escudoUrl ? (
                <img src={partida.equipeCasa.escudoUrl} alt={partida.equipeCasa.nome} className="w-14 h-14 object-contain drop-shadow" />
              ) : (
                <div className="w-12 h-12 rounded-2xl bg-white/[0.06] flex items-center justify-center">
                  {partida.equipeCasa.nomeCurto.substring(0, 2).toUpperCase()}
                </div>
              )}
            </div>
            <span className="font-bold text-white text-xs tracking-tight-apple truncate max-w-full">{partida.equipeCasa.nome}</span>
          </div>

          <div className="col-span-1 flex items-center justify-center">
            <span className="text-[#545458] font-bold text-sm">VS</span>
          </div>

          {/* Visitante */}
          <div className="col-span-3 flex flex-col items-center space-y-2">
            <div className="w-14 h-14 flex items-center justify-center font-bold text-white text-base">
              {partida.equipeVisitante.escudoUrl ? (
                <img src={partida.equipeVisitante.escudoUrl} alt={partida.equipeVisitante.nome} className="w-14 h-14 object-contain drop-shadow" />
              ) : (
                <div className="w-12 h-12 rounded-2xl bg-white/[0.06] flex items-center justify-center">
                  {partida.equipeVisitante.nomeCurto.substring(0, 2).toUpperCase()}
                </div>
              )}
            </div>
            <span className="font-bold text-white text-xs tracking-tight-apple truncate max-w-full">{partida.equipeVisitante.nome}</span>
          </div>
        </div>

        {/* Stepper Controls */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/[0.06]">
          <div className="flex items-center justify-center space-x-3 bg-white/[0.03] p-3 rounded-2xl border border-white/[0.06]">
            <button
              type="button"
              onClick={() => setPlacarCasa(Math.max(0, placarCasa - 1))}
              className="w-9 h-9 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white font-bold text-lg active:scale-95 transition-all"
            >
              -
            </button>
            <span className="text-3xl font-extrabold text-white w-12 text-center tracking-tight-apple">{placarCasa}</span>
            <button
              type="button"
              onClick={() => setPlacarCasa(placarCasa + 1)}
              className="w-9 h-9 rounded-xl bg-white text-black font-bold text-lg active:scale-95 transition-all shadow-sm"
            >
              +
            </button>
          </div>

          <div className="flex items-center justify-center space-x-3 bg-white/[0.03] p-3 rounded-2xl border border-white/[0.06]">
            <button
              type="button"
              onClick={() => setPlacarVisitante(Math.max(0, placarVisitante - 1))}
              className="w-9 h-9 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white font-bold text-lg active:scale-95 transition-all"
            >
              -
            </button>
            <span className="text-3xl font-extrabold text-white w-12 text-center tracking-tight-apple">{placarVisitante}</span>
            <button
              type="button"
              onClick={() => setPlacarVisitante(placarVisitante + 1)}
              className="w-9 h-9 rounded-xl bg-white text-black font-bold text-lg active:scale-95 transition-all shadow-sm"
            >
              +
            </button>
          </div>
        </div>

        {/* Pênaltis OBRIGATÓRIOS se empatado */}
        {empatado && (
          <div className="p-4 bg-[#FFD60A]/[0.05] border border-[#FFD60A]/30 rounded-2xl space-y-3">
            <div className="text-[#FFD60A] font-bold text-xs flex items-center space-x-1.5">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>Empate no tempo normal — Disputa de pênaltis obrigatória</span>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-1">
              <div>
                <label className="text-[11px] text-[#86868B] block mb-1 font-medium truncate">PK {partida.equipeCasa.nomeCurto}</label>
                <input
                  type="number"
                  min="0"
                  value={penaltisCasa}
                  onChange={e => setPenaltisCasa(parseInt(e.target.value) || 0)}
                  className="w-full bg-black/60 border border-white/[0.1] text-white text-center font-extrabold text-xl py-2 rounded-xl focus:border-[#FFD60A] outline-none"
                />
              </div>
              <div>
                <label className="text-[11px] text-[#86868B] block mb-1 font-medium truncate">PK {partida.equipeVisitante.nomeCurto}</label>
                <input
                  type="number"
                  min="0"
                  value={penaltisVisitante}
                  onChange={e => setPenaltisVisitante(parseInt(e.target.value) || 0)}
                  className="w-full bg-black/60 border border-white/[0.1] text-white text-center font-extrabold text-xl py-2 rounded-xl focus:border-[#FFD60A] outline-none"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Seção Elenco & Lançamento de Jogadores */}
      <div className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-6 shadow-xl space-y-5">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
          <h3 className="font-bold text-white text-sm tracking-tight-apple flex items-center space-x-2">
            <Trophy className="w-4 h-4 text-[#0A84FF]" />
            <span>Escalação e Lançamentos</span>
          </h3>
          <span className="text-[11px] text-[#86868B]">Clique em +⚽ para marcar gol</span>
        </div>

        {/* Abas para alternar os times */}
        <div className="flex bg-white/[0.06] p-1 rounded-2xl border border-white/[0.08]">
          <button
            type="button"
            onClick={() => setAbaAtiva('CASA')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold tracking-tight-apple transition-all flex items-center justify-center space-x-1.5 ${
              abaAtiva === 'CASA'
                ? 'bg-white text-black shadow-md'
                : 'text-[#86868B] hover:text-white'
            }`}
          >
            <span>{partida.equipeCasa.nomeCurto}</span>
            <span className="text-[11px] font-normal">({atletasCasa.length} atletas)</span>
          </button>
          <button
            type="button"
            onClick={() => setAbaAtiva('VISITANTE')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold tracking-tight-apple transition-all flex items-center justify-center space-x-1.5 ${
              abaAtiva === 'VISITANTE'
                ? 'bg-white text-black shadow-md'
                : 'text-[#86868B] hover:text-white'
            }`}
          >
            <span>{partida.equipeVisitante.nomeCurto}</span>
            <span className="text-[11px] font-normal">({atletasVisitante.length} atletas)</span>
          </button>
        </div>

        {/* Lista de Jogadores da Aba Ativa */}
        {abaAtiva === 'CASA' && renderListaJogadores(partida.equipeCasaId, atletasCasa)}
        {abaAtiva === 'VISITANTE' && renderListaJogadores(partida.equipeVisitanteId, atletasVisitante)}
      </div>

      {/* Resumo da Súmula */}
      <div className="bg-[#121215]/80 border border-white/[0.08] rounded-3xl p-5 shadow-xl space-y-3">
        <h4 className="text-xs font-bold text-[#86868B] uppercase tracking-wider">Eventos Marcados nesta Partida</h4>
        
        {gols.length === 0 && cartoes.length === 0 ? (
          <p className="text-xs text-[#545458] text-center py-2">Nenhum evento registrado ainda.</p>
        ) : (
          <div className="space-y-2">
            {gols.map((g, idx) => {
              const atleta = [...atletasCasa, ...atletasVisitante].find(a => a.id === g.atletaId);
              const equipe = g.equipeId === partida.equipeCasaId ? partida.equipeCasa : partida.equipeVisitante;
              return (
                <div key={`gol-${idx}`} className="flex items-center justify-between bg-white/[0.02] p-2.5 rounded-xl border border-white/[0.04] text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="text-[#30D158] font-bold">⚽ Gol</span>
                    <span className="text-white font-semibold">{atleta?.nome || 'Atleta'}</span>
                    <span className="text-[#86868B]">({equipe.nomeCurto})</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removerGolAtleta(g.atletaId, g.equipeId)}
                    className="text-[#FF453A] hover:underline text-[11px]"
                  >
                    remover
                  </button>
                </div>
              );
            })}

            {cartoes.map((c, idx) => {
              const atleta = [...atletasCasa, ...atletasVisitante].find(a => a.id === c.atletaId);
              const equipe = c.equipeId === partida.equipeCasaId ? partida.equipeCasa : partida.equipeVisitante;
              return (
                <div key={`cartao-${idx}`} className="flex items-center justify-between bg-white/[0.02] p-2.5 rounded-xl border border-white/[0.04] text-xs">
                  <div className="flex items-center space-x-2">
                    <span>{c.tipo === 'VERMELHO' ? '🟥' : '🟨'}</span>
                    <span className="text-white font-semibold">{atleta?.nome || 'Atleta'}</span>
                    <span className="text-[#86868B]">({equipe.nomeCurto})</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => alternarCartaoAtleta(c.atletaId, c.equipeId, c.tipo)}
                    className="text-[#FF453A] hover:underline text-[11px]"
                  >
                    remover
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Botão Salvar Apple Style */}
      <button
        type="submit"
        disabled={carregando}
        className="w-full py-4 rounded-full font-bold text-white text-base bg-[#0071E3] hover:bg-[#0077ED] shadow-xl shadow-blue-500/30 flex items-center justify-center space-x-2 transition-all active:scale-[0.98]"
      >
        <Save className="w-5 h-5" />
        <span>{carregando ? 'Gravando e Atualizando Tabelas...' : 'Encerrar e Salvar Partida'}</span>
      </button>
    </form>
  );
}
