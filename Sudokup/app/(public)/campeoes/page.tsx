import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export const metadata = {
  title: 'Galeria dos Campeões — SUDOKUP',
  description:
    'Todos os campeões da história do SUDOKUP em Brasília/DF e o bicampeonato do Asa Sul All Stars.',
};

const historicoCampeoes = [
  {
    edicao: 4,
    titulo: '4ª Edição • 2026',
    time: 'Asa Sul All Stars',
    fotoUrl: '/campeoes/edicao-3-asallstars.jpg',
    escudoUrl: '/escudos/asa-sul-all-stars.png',
    objectPosition: 'object-[50%_18%]',
    descricao:
      'Bicampeão consecutivo do SUDOKUP. Venceu o Mentirinhas FP por 3 × 1 na final.',
    subtitulo: 'Bicampeão consecutivo',
    destaqueEspecial: true,
  },
  {
    edicao: 3,
    titulo: '3ª Edição • 2026',
    time: 'Asa Sul All Stars',
    fotoUrl: '/campeoes/edicao-3-asallstars.jpg',
    escudoUrl: '/escudos/asa-sul-all-stars.png',
    objectPosition: 'object-[50%_18%]',
    descricao:
      'Primeiro título do Asa Sul All Stars no campeonato, abrindo a sequência do bicampeonato em 2026.',
    subtitulo: 'Primeiro título',
    destaqueEspecial: false,
  },
  {
    edicao: 2,
    titulo: '2ª Edição • 2025',
    time: 'Sigmas da Bahia',
    fotoUrl: '/campeoes/edicao-2-sigmas.jpg',
    escudoUrl: null,
    objectPosition: 'object-[50%_20%]',
    descricao:
      'Conquistaram a 2ª edição do SUDOKUP em Brasília com uma campanha consistente do início ao fim.',
    subtitulo: 'Campeão da 2ª edição',
    destaqueEspecial: false,
  },
  {
    edicao: 1,
    titulo: '1ª Edição • 2024',
    time: 'Tik Taka',
    fotoUrl: '/campeoes/edicao-1-tiktaka.jpg',
    escudoUrl: null,
    objectPosition: 'object-[50%_55%]',
    descricao:
      'Os primeiros campeões da história do SUDOKUP, levantando a taça na edição inaugural em 2024.',
    subtitulo: 'Primeiro campeão histórico',
    destaqueEspecial: false,
  },
];

export default function CampeoesPage() {
  return (
    <div className="space-y-10 pb-10">
      {/* Cabeçalho */}
      <div className="border-b border-[#60A5FA]/15 pb-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93B4E8]">
          Histórico • 4 Edições
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white mt-1 leading-none">
          Galeria dos campeões
        </h1>
        <p className="text-sm text-[#C7D9F4] mt-2">
          Todos os times campeões da história do SUDOKUP em Brasília/DF.
        </p>
      </div>

      {/* Grid de Campeões (sem selos cobrindo rostos) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {historicoCampeoes.map(item => (
          <article
            key={item.edicao}
            className={`bg-[#0D1B34] rounded-2xl overflow-hidden flex flex-col border ${
              item.destaqueEspecial
                ? 'border-[#60A5FA]/20 border-t-2 border-t-[#FFD60A]'
                : 'border-[#60A5FA]/15'
            }`}
          >
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-[#060D1A]">
              <Image
                src={item.fotoUrl}
                alt={`${item.time}, campeão da ${item.titulo}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className={`object-cover ${item.objectPosition}`}
              />
            </div>

            <div className="p-5 sm:p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-[0.18em] ${
                      item.destaqueEspecial ? 'text-[#FFD60A]' : 'text-[#93B4E8]'
                    }`}
                  >
                    {item.titulo}
                  </span>
                  <span className="text-xs text-[#C7D9F4]">{item.subtitulo}</span>
                </div>

                <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-white leading-none">
                  {item.time}
                </h2>

                <p className="text-xs sm:text-sm text-[#C7D9F4] leading-relaxed pt-1">
                  {item.descricao}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Próxima edição — sem menção a inscrições */}
      <div className="bg-[#0A1833] border border-[#60A5FA]/20 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFD60A]">
            Janeiro de 2027 • Brasília/DF
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mt-1 leading-none">
            A 5ª edição vem aí
          </h2>
          <p className="text-sm text-[#C7D9F4] mt-1.5">
            Mais informações em breve. Nos vemos em quadra em 2027.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/4a-edicao"
            className="inline-flex items-center gap-1.5 bg-white hover:bg-[#E5EDF9] text-[#060D1A] font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition-colors"
          >
            <span>Resumo da 4ª edição</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
