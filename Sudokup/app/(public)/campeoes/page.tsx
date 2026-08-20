import Image from 'next/image';
import Link from 'next/link';
import { Trophy, ArrowLeft, Sparkles, Medal } from 'lucide-react';

export const metadata = {
  title: 'Galeria dos Campeões — SUDOKUP',
  description: 'Conheça todos os grandes campeões da história do SUDOKUP em Brasília.',
};

const historicoCampeoes = [
  {
    edicao: 1,
    titulo: '1ª Edição (2024)',
    time: 'Tik Taka',
    fotoUrl: '/campeoes/edicao-1-tiktaka.jpg',
    descricao: 'Os pioneiros da história do SUDOKUP. Conquistaram a edição inaugural com um futebol envolvente e entrosamento absoluto na quadra.',
    destaque: 'Primeiro Campeão Histórico',
    corBadge: 'bg-[#FFD60A]/10 text-[#FFD60A] border-[#FFD60A]/30',
  },
  {
    edicao: 2,
    titulo: '2ª Edição (2025)',
    time: 'Sigmas da Bahia',
    fotoUrl: '/campeoes/edicao-2-sigmas.jpg',
    descricao: 'Título inesquecível sob os refletores da capital. Com um elenco aguerrido e decisivo nos momentos cruciais, levantaram a taça da 2ª Edição.',
    destaque: 'Bicampeonato de Emoção',
    corBadge: 'bg-[#0A84FF]/10 text-[#0A84FF] border-[#0A84FF]/30',
  },
  {
    edicao: 3,
    titulo: '3ª Edição (2025)',
    time: 'Asa Sul All Stars',
    fotoUrl: '/campeoes/edicao-3-asallstars.jpg',
    descricao: 'Dominaram a quadra com velocidade e finalizações implacáveis, sagrando-se os grandes campeões da 3ª Edição do SUDOKUP.',
    destaque: 'Defensores do Título',
    corBadge: 'bg-[#30D158]/10 text-[#30D158] border-[#30D158]/30',
  },
];

export default function CampeoesPage() {
  return (
    <div className="space-y-12 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="space-y-3">
        <Link href="/" className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#86868B] hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar ao Início</span>
        </Link>
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FFD60A]/10 border border-[#FFD60A]/20 flex items-center justify-center text-[#FFD60A]">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight-apple">
              Galeria dos Campeões
            </h1>
            <p className="text-sm text-[#86868B] mt-0.5">
              O hall da fama com todos os times que já ergueram a taça do SUDOKUP.
            </p>
          </div>
        </div>
      </div>

      {/* Grid de Campeões */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {historicoCampeoes.map(item => (
          <div
            key={item.edicao}
            className="bg-[#121215]/90 border border-white/[0.08] hover:border-white/[0.18] rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 group flex flex-col"
          >
            {/* Foto do Time Campeão */}
            <div className="relative w-full aspect-[4/3] bg-black/40 overflow-hidden">
              <Image
                src={item.fotoUrl}
                alt={`Time Campeão ${item.time}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121215] via-transparent to-black/30" />
              
              <div className="absolute top-3 left-3">
                <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-md ${item.corBadge}`}>
                  <Medal className="w-3.5 h-3.5" />
                  <span>{item.titulo}</span>
                </span>
              </div>
            </div>

            {/* Conteúdo */}
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-xs text-[#86868B] font-semibold">
                  <Trophy className="w-3.5 h-3.5 text-[#FFD60A]" />
                  <span>{item.destaque}</span>
                </div>
                <h2 className="text-2xl font-bold text-white tracking-tight-apple mt-1">
                  {item.time}
                </h2>
                <p className="text-xs text-[#A1A1A6] leading-relaxed mt-2">
                  {item.descricao}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-[#86868B]">
                <span>SUDOKUP Brasília</span>
                <span className="font-semibold text-white">Campeão Oficial 🏆</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Card da 4ª Edição Atual */}
      <div className="relative bg-gradient-to-r from-white/[0.06] via-white/[0.03] to-white/[0.06] border border-white/[0.1] rounded-3xl p-8 sm:p-10 shadow-2xl overflow-hidden text-center space-y-4">
        <div className="inline-flex items-center space-x-2 bg-[#30D158]/10 text-[#30D158] border border-[#30D158]/30 px-3.5 py-1 rounded-full text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>4ª Edição (2026) — Em Disputa</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight-apple">
          Quem será o próximo a entrar para a história?
        </h3>
        <p className="text-sm text-[#86868B] max-w-xl mx-auto">
          15 equipes estão na batalha pelo troféu da 4ª Edição. Acompanhe a tabela e o mata-mata para descobrir o novo campeão!
        </p>
        <div className="pt-2">
          <Link
            href="/jogos"
            className="inline-flex items-center space-x-2 bg-white text-black font-bold text-xs px-6 py-3 rounded-full hover:bg-[#F5F5F7] transition-all shadow-md active:scale-95"
          >
            <span>Ver Confrontos da 4ª Edição</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
