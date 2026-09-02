import Image from 'next/image';
import Link from 'next/link';
import { Trophy, Award, ArrowRight } from 'lucide-react';
import { ArtilheiroStats } from '@/lib/sudokup-engine/types';

interface Props {
  artilheiros?: ArtilheiroStats[];
}

export function RankingArtilharia({ artilheiros }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* 1º Lugar - Artilheiro */}
      <div className="border-2 border-[#FFD60A]/40 bg-[#FFD60A]/[0.05] rounded-3xl p-6 relative overflow-hidden backdrop-blur-md flex flex-col justify-between shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <span className="bg-[#FFD60A] text-black text-[10px] font-black px-2.5 py-1 rounded-full flex items-center space-x-1">
            <Trophy className="w-3 h-3 fill-black" />
            <span>ARTILHEIRO 🥇</span>
          </span>
          <span className="text-xl">🏆</span>
        </div>

        <div className="space-y-3 my-2 flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-white/[0.08] border border-[#FFD60A]/30 flex items-center justify-center p-2 flex-shrink-0 shadow-md">
            <Image
              src="/escudos/asa-sul-all-stars.png"
              alt="Asa Sul All Stars"
              width={48}
              height={48}
              className="object-contain"
            />
          </div>

          <div>
            <span className="text-[10px] font-bold text-[#FFD60A] uppercase tracking-wider block">
              1º Lugar • Chuteira de Ouro
            </span>
            <h3 className="font-black text-white text-lg tracking-tight-apple">
              Carlos Eduardo Rieche
            </h3>
            <p className="text-xs text-[#D1D1D6] font-medium">Asa Sul All Stars</p>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between">
          <span className="text-xs text-[#86868B] font-medium">Equipe Campeã</span>
          <Link
            href="/artilharia"
            className="text-xs font-semibold text-[#FFD60A] hover:underline flex items-center space-x-0.5"
          >
            <span>Ver detalhes</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* 2º Lugar - Vice-Artilheiro */}
      <div className="border border-white/20 bg-white/[0.03] rounded-3xl p-6 relative overflow-hidden backdrop-blur-md flex flex-col justify-between shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <span className="bg-white/20 text-white text-[10px] font-black px-2.5 py-1 rounded-full flex items-center space-x-1 border border-white/30">
            <Award className="w-3 h-3" />
            <span>VICE-ARTILHEIRO 🥈</span>
          </span>
          <span className="text-xl">🥈</span>
        </div>

        <div className="space-y-3 my-2 flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-white/[0.08] border border-white/[0.15] flex items-center justify-center p-2 flex-shrink-0 shadow-md">
            <Image
              src="/escudos/mentirinhas-fp.png"
              alt="Mentirinhas FP"
              width={48}
              height={48}
              className="object-contain"
            />
          </div>

          <div>
            <span className="text-[10px] font-bold text-[#A1A1A6] uppercase tracking-wider block">
              2º Lugar • Chuteira de Prata
            </span>
            <h3 className="font-black text-white text-lg tracking-tight-apple">
              Bernardo
            </h3>
            <p className="text-xs text-[#D1D1D6] font-medium">Mentirinhas FP</p>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between">
          <span className="text-xs text-[#86868B] font-medium">Equipe Finalista</span>
          <Link
            href="/artilharia"
            className="text-xs font-semibold text-white hover:underline flex items-center space-x-0.5"
          >
            <span>Ver detalhes</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
