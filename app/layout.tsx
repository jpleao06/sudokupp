import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SUDOKUP 4ª Edição — Campeonato de Futsal Brasília',
  description: 'Sistema oficial do SUDOKUP. Acompanhe resultados, tabela de classificação, chaveamento e artilharia com design moderno e atualização em tempo real.',
  openGraph: {
    title: 'SUDOKUP 4ª Edição — Campeonato Oficial de Futsal',
    description: 'Acompanhe partidas, tabelas e estatísticas do campeonato de futsal em Brasília/DF.',
    url: 'https://sudokup.com.br',
    siteName: 'SUDOKUP',
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} dark selection:bg-blue-600 selection:text-white`}>
      <body className="bg-[#000000] text-[#F5F5F7] font-sans antialiased tracking-tight-apple">
        {children}
      </body>
    </html>
  );
}
