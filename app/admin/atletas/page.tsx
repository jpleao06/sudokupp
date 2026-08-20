import { listarEquipesDaEdicao } from '@/services/equipes-service';
import { cadastrarAtletaAction, excluirAtletaAction } from '@/actions/atletas-actions';
import { revalidatePath } from 'next/cache';

export const revalidate = 0;

export default async function AdminAtletasPage() {
  const equipes = await listarEquipesDaEdicao();

  async function handleAddAthlete(formData: FormData) {
    'use server';
    const participacaoId = formData.get('participacaoId') as string;
    const nome = formData.get('nome') as string;
    const numeroCamisa = parseInt(formData.get('numeroCamisa') as string) || undefined;

    await cadastrarAtletaAction({ participacaoId, nome, numeroCamisa });
    revalidatePath('/admin/atletas');
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight-apple">Atletas</h1>
        <p className="text-[#86868B] text-sm mt-1">
          Inscrição com limite estrito de no máximo <strong className="text-white">12 atletas</strong> por equipe.
        </p>
      </div>

      {/* Form Inscrição */}
      <div className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-xl max-w-xl space-y-4">
        <h2 className="text-base font-bold text-white tracking-tight-apple">Inscrever Novo Atleta</h2>

        <form action={handleAddAthlete} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-[#86868B] block mb-1">Equipe</label>
            <select
              name="participacaoId"
              required
              className="w-full bg-black/60 border border-white/[0.1] text-white text-xs px-3.5 py-2.5 rounded-xl focus:border-[#0A84FF] outline-none"
            >
              {equipes.map(eq => (
                <option key={eq.participacaoId} value={eq.participacaoId}>
                  {eq.nomeCurto} (Grupo {eq.grupo}) — {eq.totalAtletas}/12 inscritos
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="text-xs font-medium text-[#86868B] block mb-1">Nome Completo</label>
              <input
                type="text"
                name="nome"
                required
                placeholder="Ex: João Pedro Silva"
                className="w-full bg-black/60 border border-white/[0.1] text-white text-xs px-3.5 py-2.5 rounded-xl focus:border-[#0A84FF] outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#86868B] block mb-1">Camisa nº</label>
              <input
                type="number"
                name="numeroCamisa"
                placeholder="10"
                min="1"
                max="99"
                className="w-full bg-black/60 border border-white/[0.1] text-white text-xs px-3.5 py-2.5 rounded-xl focus:border-[#0A84FF] outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-full font-bold text-white text-xs bg-[#0071E3] hover:bg-[#0077ED] shadow-sm transition-all"
          >
            Inscrever Atleta
          </button>
        </form>
      </div>

      {/* Grid de Status dos Elencos */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white tracking-tight-apple">Status dos Elencos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {equipes.map(eq => {
            const limiteAtingido = eq.totalAtletas >= 12;

            return (
              <div key={eq.id} className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-5 space-y-3 shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm tracking-tight-apple">{eq.nomeCurto}</span>
                  <span
                    className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${
                      limiteAtingido
                        ? 'bg-[#FF453A]/10 text-[#FF453A] border border-[#FF453A]/20'
                        : 'bg-[#30D158]/10 text-[#30D158] border border-[#30D158]/20'
                    }`}
                  >
                    {eq.totalAtletas}/12 atletas
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
