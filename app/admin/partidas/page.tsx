'use me';
'use server';

import { listarPartidas } from '@/services/partidas-service';
import { importarPartidasCSVAction } from '@/actions/partidas-actions';
import { CardPartida } from '@/components/partidas/card-partida';
import Link from 'next/link';
import { FileSpreadsheet, Play } from 'lucide-react';
import { revalidatePath } from 'next/cache';

export default async function AdminPartidasPage() {
  const partidas = await listarPartidas();

  async function handleImportCSV(formData: FormData) {
    'use server';
    const csvContent = formData.get('csvContent') as string;
    if (!csvContent) return;

    const linhas = csvContent.trim().split('\n');
    const dadosImportar = [];

    for (const l of linhas) {
      const partes = l.split(',').map(p => p.trim());
      if (partes.length >= 6) {
        dadosImportar.push({
          data: partes[0],
          horario: partes[1],
          fase: partes[2],
          grupo: partes[3] || undefined,
          equipeCasa: partes[4],
          equipeVisitante: partes[5],
          local: partes[6] || undefined,
        });
      }
    }

    await importarPartidasCSVAction(dadosImportar);
    revalidatePath('/admin/partidas');
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight-apple">Partidas & Importação</h1>
        <p className="text-[#86868B] text-sm mt-1">Gerencie e importe confrontos em lote do SUDOKUP 4ª Edição.</p>
      </div>

      {/* Importação CSV Apple Card */}
      <div className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-xl space-y-4 max-w-xl">
        <div className="flex items-center space-x-2">
          <FileSpreadsheet className="w-5 h-5 text-[#30D158]" />
          <h2 className="text-base font-bold text-white tracking-tight-apple">Importar Tabela via CSV</h2>
        </div>

        <p className="text-xs text-[#86868B]">
          Formato: <code className="text-white bg-black/60 px-1.5 py-0.5 rounded">AAAA-MM-DD, HH:MM, GRUPOS, A, Falcões, Titãs, Ginásio Principal</code>
        </p>

        <form action={handleImportCSV} className="space-y-3">
          <textarea
            name="csvContent"
            rows={3}
            placeholder="2026-09-01, 19:00, GRUPOS, A, Falcões, Titãs, Ginásio Principal"
            className="w-full bg-black/60 border border-white/[0.1] text-white font-mono text-xs p-3 rounded-2xl focus:border-[#0A84FF] outline-none"
          ></textarea>

          <button
            type="submit"
            className="w-full py-3 rounded-full font-bold text-white text-xs bg-[#30D158]/20 hover:bg-[#30D158]/30 text-[#30D158] border border-[#30D158]/40 transition-all"
          >
            Importar Tabela CSV
          </button>
        </form>
      </div>

      {/* Lista de Partidas */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white tracking-tight-apple">Partidas Cadastradas ({partidas.length})</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {partidas.map(p => (
            <div key={p.id} className="relative group space-y-2">
              <CardPartida {...p} dataHora={p.dataHora} status={p.status as any} fase={p.fase} />
              <div className="text-center">
                <Link
                  href={`/admin/partidas/${p.id}/resultado`}
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] px-4 py-1.5 rounded-full transition-colors"
                >
                  <Play className="w-3 h-3 text-[#30D158]" />
                  <span>Lançar Súmula</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
