import Link from 'next/link';
import Image from 'next/image';

export function FooterPublico() {
  return (
    <footer className="bg-[#050B16] border-t border-[#60A5FA]/15 mt-16 sm:mt-20 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 flex-shrink-0">
              <Image
                src="/logo.png"
                alt="SUDOKUP"
                fill
                sizes="32px"
                className="object-contain"
              />
            </div>
            <div>
              <span className="font-display text-base font-extrabold tracking-wide text-white uppercase">
                SUDOKUP
              </span>
              <p className="text-[11px] text-[#93B4E8]">
                Campeonato de Futsal • Brasília/DF
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#93B4E8]">
            <Link href="/" className="hover:text-white transition-colors">Início</Link>
            <Link href="/4a-edicao" className="hover:text-white transition-colors">4ª Edição</Link>
            <Link href="/equipes" className="hover:text-white transition-colors">Equipes</Link>
            <Link href="/campeoes" className="hover:text-white transition-colors">Campeões</Link>
            <Link href="/admin/login" className="hover:text-white transition-colors">Admin</Link>
          </div>

          <p className="text-[11px] text-[#64748B] text-center">
            © 2026–2027 SUDOKUP • Brasília/DF
          </p>
        </div>
      </div>
    </footer>
  );
}
