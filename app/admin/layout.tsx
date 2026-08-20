import { cookies } from 'next/headers';
import Link from 'next/link';
import Image from 'next/image';
import { logoutAdminAction } from '@/actions/auth-actions';
import { LogOut, ArrowLeft } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = cookies();
  const session = cookieStore.get('sudokup_admin_session')?.value;

  return (
    <div className="min-h-screen bg-[#000000] text-[#F5F5F7] font-sans antialiased tracking-tight-apple">
      {/* Header Admin Apple Style */}
      <header className="bg-[#0A0A0C]/80 backdrop-blur-2xl border-b border-white/[0.08] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Link href="/admin" className="flex items-center space-x-2.5">
                <div className="relative w-8 h-8 flex-shrink-0">
                  <Image
                    src="/logo.png"
                    alt="SUDOKUP Logo"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
                <span className="font-bold text-white text-base tracking-tight-apple">Painel Admin</span>
              </Link>
              <span className="bg-white/[0.06] text-[#A1A1A6] font-semibold text-[10px] px-2 py-0.5 rounded-full border border-white/[0.08]">
                4ª Edição
              </span>
            </div>

            <nav className="hidden md:flex items-center space-x-1 bg-white/[0.04] p-1 rounded-full border border-white/[0.06] text-xs font-semibold">
              <Link href="/admin" className="px-3.5 py-1.5 text-[#A1A1A6] hover:text-white rounded-full hover:bg-white/[0.06] transition-colors">
                Dashboard
              </Link>
              <Link href="/admin/partidas" className="px-3.5 py-1.5 text-[#A1A1A6] hover:text-white rounded-full hover:bg-white/[0.06] transition-colors">
                Partidas
              </Link>
              <Link href="/admin/equipes" className="px-3.5 py-1.5 text-[#A1A1A6] hover:text-white rounded-full hover:bg-white/[0.06] transition-colors">
                Equipes
              </Link>
              <Link href="/admin/atletas" className="px-3.5 py-1.5 text-[#A1A1A6] hover:text-white rounded-full hover:bg-white/[0.06] transition-colors">
                Atletas
              </Link>
              <Link href="/admin/qrcode" className="px-3.5 py-1.5 text-[#A1A1A6] hover:text-white rounded-full hover:bg-white/[0.06] transition-colors">
                QR Code
              </Link>
            </nav>

            <div className="flex items-center space-x-3">
              <Link
                href="/"
                target="_blank"
                className="text-xs font-medium text-[#86868B] hover:text-white flex items-center space-x-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Site Público</span>
              </Link>
              <form action={logoutAdminAction}>
                <button
                  type="submit"
                  className="p-2 rounded-xl bg-white/[0.04] text-[#FF453A] hover:bg-[#FF453A]/10 border border-white/[0.08] transition-colors"
                  title="Sair"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </header>

      {/* Main Admin Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
