'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Trophy, Calendar, Table, Flame, ShieldAlert, GitMerge, Users, Menu, X, Lock } from 'lucide-react';

export function HeaderPublico() {
  const [menuAberto, setMenuAberto] = useState(false);
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Início', icon: Trophy },
    { href: '/jogos', label: 'Jogos', icon: Calendar },
    { href: '/classificacao', label: 'Classificação', icon: Table },
    { href: '/artilharia', label: 'Artilharia', icon: Flame },
    { href: '/disciplina', label: 'Disciplina', icon: ShieldAlert },
    { href: '/mata-mata', label: 'Mata-Mata', icon: GitMerge },
    { href: '/equipes', label: 'Equipes', icon: Users },
    { href: '/campeoes', label: 'Campeões 🏆', icon: Trophy },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#000000]/80 backdrop-blur-2xl border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Oficial SUDOKUP */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-9 h-9 flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
              <Image
                src="/logo.png"
                alt="SUDOKUP Logo Oficial"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg text-white tracking-tight-apple">SUDOKUP</span>
                <span className="bg-[#FFD60A]/15 text-[#FFD60A] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#FFD60A]/30 flex items-center space-x-1">
                  <span>4ª Edição • Bicampeão 🏆</span>
                </span>
              </div>
              <p className="text-[11px] text-[#86868B] font-medium leading-none">Brasília • Futsal</p>
            </div>
          </Link>

          {/* Desktop Nav Pills */}
          <nav className="hidden md:flex items-center space-x-1 bg-white/[0.04] p-1.5 rounded-full border border-white/[0.06]">
            {links.map(link => {
              const ativo = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-tight-apple transition-all duration-200 ${
                    ativo
                      ? 'bg-white text-black font-bold shadow-sm'
                      : 'text-[#A1A1A6] hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Botão Admin & Mobile */}
          <div className="flex items-center space-x-2">
            <Link
              href="/admin/login"
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/[0.06] hover:bg-white/[0.12] text-[#F5F5F7] border border-white/[0.08] transition-all"
            >
              <Lock className="w-3 h-3 text-[#A1A1A6]" />
              <span>Admin</span>
            </Link>

            <button
              onClick={() => setMenuAberto(!menuAberto)}
              className="md:hidden p-2 rounded-xl text-[#A1A1A6] hover:text-white bg-white/[0.04] border border-white/[0.08]"
              aria-label="Abrir Menu"
            >
              {menuAberto ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Drawer Mobile Apple Style */}
      {menuAberto && (
        <div className="md:hidden bg-[#0A0A0C]/95 backdrop-blur-2xl border-b border-white/[0.08] px-4 py-4 space-y-1.5">
          {links.map(link => {
            const Icon = link.icon;
            const ativo = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuAberto(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-2xl text-sm font-semibold tracking-tight-apple transition-all ${
                  ativo
                    ? 'bg-white text-black font-bold'
                    : 'text-[#A1A1A6] hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            );
          })}
          <Link
            href="/admin/login"
            onClick={() => setMenuAberto(false)}
            className="flex items-center space-x-3 px-4 py-3 rounded-2xl text-sm font-semibold text-[#0A84FF] bg-[#0A84FF]/10 border border-[#0A84FF]/20"
          >
            <Lock className="w-4 h-4" />
            <span>Painel Administrativo</span>
          </Link>
        </div>
      )}
    </header>
  );
}
