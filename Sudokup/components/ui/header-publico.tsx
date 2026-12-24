'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '/', label: 'Início', match: (p: string) => p === '/' },
  {
    href: '/4a-edicao',
    label: '4ª Edição',
    match: (p: string) =>
      p.startsWith('/4a-edicao') ||
      p.startsWith('/classificacao') ||
      p.startsWith('/artilharia'),
  },
  {
    href: '/equipes',
    label: 'Equipes',
    match: (p: string) => p.startsWith('/equipes'),
  },
  {
    href: '/campeoes',
    label: 'Campeões',
    match: (p: string) => p.startsWith('/campeoes'),
  },
];

export function HeaderPublico() {
  const [menuAberto, setMenuAberto] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-[#060D1A]/92 backdrop-blur-md border-b border-[#60A5FA]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Oficial SUDOKUP */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 flex-shrink-0">
              <Image
                src="/logo.png"
                alt="SUDOKUP"
                fill
                sizes="36px"
                className="object-contain"
                priority
              />
            </div>
            <div className="leading-none">
              <div className="flex items-center gap-2">
                <span className="font-display text-xl font-extrabold tracking-wide text-white uppercase">
                  SUDOKUP
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FFD60A] border-l border-white/15 pl-2">
                  5ª Edição
                </span>
              </div>
              <p className="text-[11px] text-[#93B4E8] font-medium mt-0.5">
                Brasília/DF • Jan 2027
              </p>
            </div>
          </Link>

          {/* Desktop Nav (4 abas limpas) */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navegação principal">
            {links.map(link => {
              const ativo = link.match(pathname);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    ativo
                      ? 'bg-white text-[#060D1A]'
                      : 'text-[#C7D9F4] hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Admin & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <Link
              href="/admin/login"
              className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium text-[#93B4E8] hover:text-white border border-[#60A5FA]/20 hover:border-[#60A5FA]/40 transition-colors"
            >
              Admin
            </Link>

            <button
              type="button"
              onClick={() => setMenuAberto(!menuAberto)}
              className="md:hidden p-2 rounded-lg text-[#D7E3F5] hover:text-white border border-[#60A5FA]/20"
              aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuAberto}
            >
              {menuAberto ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      {menuAberto && (
        <nav
          className="md:hidden bg-[#0A162C] border-b border-[#60A5FA]/15 px-4 py-3"
          aria-label="Navegação mobile"
        >
          <div className="divide-y divide-[#60A5FA]/10">
            {links.map(link => {
              const ativo = link.match(pathname);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuAberto(false)}
                  className={`block py-3.5 text-sm font-semibold transition-colors ${
                    ativo ? 'text-[#FFD60A]' : 'text-[#D7E3F5] hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/admin/login"
              onClick={() => setMenuAberto(false)}
              className="block py-3.5 text-sm font-medium text-[#93B4E8] hover:text-white"
            >
              Painel Administrativo
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
