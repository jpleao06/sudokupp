import './globals.css';
import type { Metadata } from 'next';
import { Inter, Barlow_Condensed } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://sudokupp.vercel.app'),
  title: 'SUDOKUP — 5ª Edição vem aí | Janeiro de 2027 • Brasília/DF',
  description:
    'A 5ª edição do SUDOKUP vem aí em janeiro de 2027, em Brasília/DF. Confira os campeões, o retrospecto da 4ª edição e boas festas.',
  openGraph: {
    title: 'SUDOKUP — A 5ª edição vem aí',
    description:
      'Janeiro de 2027 • Brasília/DF. Boas festas! Nos vemos em quadra em 2027.',
    url: 'https://sudokupp.vercel.app',
    siteName: 'SUDOKUP',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SUDOKUP — A 5ª edição vem aí',
    description:
      'Janeiro de 2027 • Brasília/DF. Boas festas! Nos vemos em quadra em 2027.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${barlowCondensed.variable} dark selection:bg-blue-600 selection:text-white`}
    >
      <body className="bg-[#000000] text-[#F5F5F7] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
