import Image from 'next/image';
import Link from 'next/link';
import { Trophy, ArrowLeft, Sparkles, Medal, Star, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Galeria dos Campeões — SUDOKUP',
  description: 'Conheça todos os grandes campeões da história do SUDOKUP em Brasília e o bicampeonato histórico do Asa Sul All Stars.',
};

const historicoCampeoes = [
  {
    edicao: 4,
    titulo: '4ª Edição (2026)',
    time: 'Asa Sul All Stars',
    fotoUrl: '/campeoes/edicao-3-asallstars.jpg',
    escudoUrl: '/campeoes/escudo-asasul.png',
    objectPosition: 'object-top',
    descricao: 'Consagraram-se BICAMPEÕES históricos do SUDOKUP com uma campanha irretocável e triunfo de 3 a 1 sobre o Mentirinhas FP na Grande Final.',
    destaque: '⭐️⭐️ Bicampeão Consecutivo',
    corBadge: 'bg-[#FFD60A]/20 text-[#FFD60A] border-[#FFD60A]/50 font-black',
    corAcento: '#FFD60A',
    estrelas: 2,
    destaqueEspecial: true,
  },
  {
    edicao: 3,
    titulo: '3ª Edição (2025)',
    time: 'Asa Sul All Stars',
    fotoUrl: '/campeoes/edicao-3-asallstars.jpg',
    escudoUrl: '/campeoes/escudo-asasul.png',
    objectPosition: 'object-top',
    descricao: 'Dominaram a quadra com velocidade e finalizações implacáveis, conquistando seu primeiro troféu e iniciando a dinastia na capital.',
    destaque: 'Primeiro Título do Asa Sul',
    corBadge: 'bg-[#30D158]/10 text-[#30D158] border-[#30D158]/30',
    corAcento: '#30D158',
    estrelas: 1,
    destaqueEspecial: false,
  },
  {
    edicao: 2,
    titulo: '2ª Edição (2025)',
    time: 'Sigmas da Bahia',
    fotoUrl: '/campeoes/edicao-2-sigmas.jpg',
    escudoUrl: '/campeoes/escudo-sigmas.jpg',
    objectPosition: 'object-center',
    descricao: 'Título inesquecível sob os refletores da capital. Com um elenco aguerrido e decisivo nos momentos cruciais, levantaram a taça da 2ª Edição.',
    destaque: 'Campeões da 2ª Edição',
    corBadge: 'bg-[#0A84FF]/10 text-[#0A84FF] border-[#0A84FF]/30',
    corAcento: '#0A84FF',
    estrelas: 1,
    destaqueEspecial: false,
  },
  {
    edicao: 1,
    titulo: '1ª Edição (2024)',
    time: 'Tik Taka',
    fotoUrl: '/campeoes/edicao-1-tiktaka.jpg',
    escudoUrl: '/campeoes/escudo-tiktaka.jpg',
    objectPosition: 'object-center',
    descricao: 'Os pioneiros da história do SUDOKUP. Conquistaram a edição inaugural com um futebol envolvente e entrosamento absoluto na quadra.',
    destaque: 'Primeiro Campeão Histórico',
    corBadge: 'bg-[#FFD60A]/10 text-[#FFD60A] border-[#FFD60A]/30',
    corAcento: '#FFD60A',
    estrelas: 1,
    destaqueEspecial: false,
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
          <div className="w-12 h-12 rounded-2xl bg-[#FFD60A]/15 border border-[#FFD60A]/30 flex items-center justify-center text-[#FFD60A] shadow-lg shadow-yellow-500/10">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight-apple">
                Galeria dos Campeões
              </h1>
              <span className="bg-[#FFD60A]/15 text-[#FFD60A] text-xs font-bold px-2.5 py-0.5 rounded-full border border-[#FFD60A]/30">
                4 Edições
              </span>
            </div>
            <p className="text-sm text-[#86868B] mt-0.5">
              O hall da fama oficial com os grandes clubes que marcaram a história do SUDOKUP.
            </p>
          </div>
        </div>
      </div>

      {/* Grid de Campeões */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {historicoCampeoes.map(item => (
          <div
            key={item.edicao}
            className={`bg-[#121215]/90 rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 group flex flex-col ${
              item.destaqueEspecial
                ? 'border-2 border-[#FFD60A]/40 shadow-yellow-500/10 hover:border-[#FFD60A]/70'
                : 'border border-white/[0.08] hover:border-white/[0.18]'
            }`}
          >
            {/* Foto do Time Campeão */}
            <div className="relative w-full aspect-[16/9] bg-black/40 overflow-hidden">
              <Image
                src={item.fotoUrl}
                alt={`Time Campeão ${item.time}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121215] via-black/20 to-black/30" />
              
              <div className="absolute top-3 left-3 flex items-center space-x-2">
                <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs border backdrop-blur-md ${item.corBadge}`}>
                  <Medal className="w-3.5 h-3.5" />
                  <span>{item.titulo}</span>
                </span>
                {item.destaqueEspecial && (
                  <span className="bg-[#FFD60A] text-black text-[11px] font-black px-2.5 py-1 rounded-full flex items-center space-x-1 shadow-md">
                    <Star className="w-3 h-3 fill-black text-black" />
                    <span>BICAMPEÃO</span>
                  </span>
                )}
              </div>
            </div>

            {/* Conteúdo */}
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-xs text-[#86868B] font-semibold">
                  <Trophy className="w-3.5 h-3.5 text-[#FFD60A]" />
                  <span className={item.destaqueEspecial ? 'text-[#FFD60A] font-bold' : ''}>{item.destaque}</span>
                </div>
                <h2 className="text-2xl font-bold text-white tracking-tight-apple mt-1 flex items-center space-x-2">
                  <span>{item.time}</span>
                  {item.estrelas === 2 && (
                    <span className="text-[#FFD60A] text-sm flex items-center space-x-0.5">
                      <Star className="w-4 h-4 fill-[#FFD60A] text-[#FFD60A]" />
                      <Star className="w-4 h-4 fill-[#FFD60A] text-[#FFD60A]" />
                    </span>
                  )}
                </h2>
                <p className="text-xs text-[#A1A1A6] leading-relaxed mt-2">
                  {item.descricao}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-[#86868B]">
                <span className="flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#30D158]" />
                  <span>SUDOKUP Brasília</span>
                </span>
                <span className="font-semibold text-white">Campeão Oficial 🏆</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Banner de Celebração e Próxima Edição */}
      <div className="relative bg-gradient-to-br from-[#FFD60A]/10 via-white/[0.04] to-transparent border border-[#FFD60A]/30 rounded-3xl p-8 sm:p-10 shadow-2xl overflow-hidden text-center space-y-4">
        <div className="inline-flex items-center space-x-2 bg-[#FFD60A]/15 text-[#FFD60A] border border-[#FFD60A]/30 px-4 py-1 rounded-full text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Legado & Tradição no Futsal do DF</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight-apple">
          Quem Desafiará o Bicampeão na 5ª Edição?
        </h3>
        <p className="text-sm text-[#86868B] max-w-xl mx-auto">
          O Asa Sul All Stars entra para a história com o bicampeonato consecutivo. Fique ligado para as novidades e inscrições da próxima edição do maior campeonato amador de Brasília!
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/mata-mata"
            className="inline-flex items-center space-x-2 bg-white text-black font-bold text-xs px-6 py-3 rounded-full hover:bg-[#F5F5F7] transition-all shadow-md active:scale-95"
          >
            <span>Ver Chaveamento do Mata-Mata</span>
          </Link>
          <Link
            href="/jogos"
            className="inline-flex items-center space-x-2 bg-white/[0.06] hover:bg-white/[0.12] text-[#F5F5F7] font-semibold text-xs px-5 py-3 rounded-full border border-white/[0.08] transition-all"
          >
            <span>Resultados de Todos os Jogos</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

