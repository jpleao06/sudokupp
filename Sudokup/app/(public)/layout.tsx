import { HeaderPublico } from '@/components/ui/header-publico';
import { FooterPublico } from '@/components/ui/footer-publico';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#060D1A] text-gray-100 font-sans antialiased">
      <HeaderPublico />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        {children}
      </main>
      <FooterPublico />
    </div>
  );
}
