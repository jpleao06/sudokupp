import Image from 'next/image';
import Link from 'next/link';
import { Trophy, Award, Flame, ArrowRight } from 'lucide-react';

export const revalidate = 10;

export default function ArtilhariaPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <div className="inline-flex items-center space-x-2 bg-[#FFD60A]/15 border border-[#FFD60A]/30 text-[#FFD60A] text-xs font-bold px-3.5 py-1.5 rounded-full mb-3 shadow-md">
          <Flame className="w-4 h-4 text-[#FFD60A]" />
          <span>Quadro Oficial de Artilharia • SUDOKUP 4ª Edição</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight-apple">
          Artilheiros Oficiais
        </h1>
        <p className="text-[#86868B] text-sm sm:text-base mt-1">
          Destaques individuais de gols do SUDOKUP 4ª Edição em Brasília.
        </p>
      </div>

      {/* Grid com Artilheiro e Vice-Artilheiro */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1º Lugar - Artilheiro */}
        <div className="bg-gradient-to-b from-[#FFD60A]/15 via-[#121215]/95 to-[#121215] border-2 border-[#FFD60A]/50 rounded-3xl p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-[#FFD60A]/80 transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFD60A]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="bg-[#FFD60A] text-black text-xs font-black px-3.5 py-1.5 rounded-full flex items-center space-x-1.5 shadow-lg">
                <Trophy className="w-3.5 h-3.5 fill-black" />
                <span>ARTILHEIRO 🥇</span>
              </span>
              <span className="text-2xl">🏆</span>
            </div>

            <div className="flex items-center space-x-4 pt-2">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-white/[0.08] p-2 rounded-2xl border border-[#FFD60A]/40 flex items-center justify-center flex-shrink-0 shadow-md">
                <Image
                  src="/escudos/asa-sul-all-stars.png"
                  alt="Asa Sul All Stars"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>

              <div>
                <span className="text-xs font-bold text-[#FFD60A] uppercase tracking-wider block mb-1">
                  1º Lugar • Chuteira de Ouro
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight-apple">
                  Carlos Eduardo Rieche
                </h2>
                <Link
                  href="/equipes/asa-sul-all-stars"
                  className="text-sm font-semibold text-[#D1D1D6] hover:text-[#FFD60A] transition-colors inline-flex items-center space-x-1 mt-0.5"
                >
                  <span>Asa Sul All Stars</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/[0.08] flex items-center justify-between">
            <span className="text-xs text-[#86868B] font-medium">Equipe Campeã</span>
            <span className="bg-[#FFD60A]/10 text-[#FFD60A] border border-[#FFD60A]/30 text-xs font-bold px-3 py-1 rounded-full">
              Bicampeão ⭐️⭐️
            </span>
          </div>
        </div>

        {/* 2º Lugar - Vice-Artilheiro */}
        <div className="bg-gradient-to-b from-white/[0.08] via-[#121215]/95 to-[#121215] border border-white/[0.18] rounded-3xl p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-white/[0.35] transition-all duration-300">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="bg-white/20 text-white text-xs font-black px-3.5 py-1.5 rounded-full flex items-center space-x-1.5 border border-white/30 shadow-md">
                <Award className="w-3.5 h-3.5" />
                <span>VICE-ARTILHEIRO 🥈</span>
              </span>
              <span className="text-2xl">🥈</span>
            </div>

            <div className="flex items-center space-x-4 pt-2">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-white/[0.08] p-2 rounded-2xl border border-white/[0.15] flex items-center justify-center flex-shrink-0 shadow-md">
                <Image
                  src="/escudos/mentirinhas-fp.png"
                  alt="Mentirinhas FP"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>

              <div>
                <span className="text-xs font-bold text-[#A1A1A6] uppercase tracking-wider block mb-1">
                  2º Lugar • Chuteira de Prata
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight-apple">
                  Bernardo
                </h2>
                <Link
                  href="/equipes/mentirinhas-fp"
                  className="text-sm font-semibold text-[#D1D1D6] hover:text-white transition-colors inline-flex items-center space-x-1 mt-0.5"
                >
                  <span>Mentirinhas FP</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/[0.08] flex items-center justify-between">
            <span className="text-xs text-[#86868B] font-medium">Equipe Finalista</span>
            <span className="bg-white/10 text-white border border-white/20 text-xs font-bold px-3 py-1 rounded-full">
              Vice-Campeão 🥈
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

