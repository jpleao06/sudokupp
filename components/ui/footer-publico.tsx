import Link from 'next/link';
import Image from 'next/image';
import { Shield } from 'lucide-react';

export function FooterPublico() {
  return (
    <footer className="bg-[#000000] border-t border-white/[0.06] mt-20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3">
            <div className="relative w-8 h-8 flex-shrink-0">
              <Image
                src="/logo.png"
                alt="SUDOKUP Logo"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <span className="font-bold text-[#F5F5F7] text-sm tracking-tight-apple">SUDOKUP</span>
              <p className="text-[11px] text-[#86868B]">Campeonato Oficial de Futsal • Brasília/DF</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#86868B]">
            <Link href="/" className="hover:text-white transition-colors">Início</Link>
            <Link href="/jogos" className="hover:text-white transition-colors">Jogos</Link>
            <Link href="/classificacao" className="hover:text-white transition-colors">Classificação</Link>
            <Link href="/artilharia" className="hover:text-white transition-colors">Artilharia</Link>
            <Link href="/disciplina" className="hover:text-white transition-colors">Disciplina</Link>
            <Link href="/mata-mata" className="hover:text-white transition-colors">Mata-Mata</Link>
            <Link href="/admin/login" className="hover:text-[#0A84FF] transition-colors flex items-center space-x-1">
              <Shield className="w-3 h-3" />
              <span>Painel</span>
            </Link>
          </div>

          <p className="text-[11px] text-[#545458] text-center">
            © 2026 SUDOKUP. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
