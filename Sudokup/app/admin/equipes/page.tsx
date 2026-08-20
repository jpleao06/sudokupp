'use me';
'use server';

import { listarEquipesDaEdicao } from '@/services/equipes-service';
import { cadastrarEquipeAction } from '@/actions/equipes-actions';
import { revalidatePath } from 'next/cache';

export default async function AdminEquipesPage() {
  const equipes = await listarEquipesDaEdicao();

  async function handleFormSubmit(formData: FormData) {
    'use server';
    const nome = formData.get('nome') as string;
    const nomeCurto = formData.get('nomeCurto') as string;
    const grupo = formData.get('grupo') as any;
    const escudoUrl = formData.get('escudoUrl') as string;

    await cadastrarEquipeAction({ nome, nomeCurto, grupo, escudoUrl });
    revalidatePath('/admin/equipes');
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight-apple">Equipes</h1>
        <p className="text-[#86868B] text-sm mt-1">Cadastro e controle das 16 equipes do SUDOKUP 4ª Edição.</p>
      </div>

      {/* Form Cadastro */}
      <div className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-xl max-w-xl space-y-4">
        <h2 className="text-base font-bold text-white tracking-tight-apple">Cadastrar Nova Equipe</h2>

        <form action={handleFormSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-[#86868B] block mb-1">Nome Completo</label>
              <input
                type="text"
                name="nome"
                required
                placeholder="Ex: Falcões Brasília FC"
                className="w-full bg-black/60 border border-white/[0.1] text-white text-xs px-3.5 py-2.5 rounded-xl focus:border-[#0A84FF] outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#86868B] block mb-1">Nome Curto</label>
              <input
                type="text"
                name="nomeCurto"
                required
                placeholder="Ex: Falcões"
                className="w-full bg-black/60 border border-white/[0.1] text-white text-xs px-3.5 py-2.5 rounded-xl focus:border-[#0A84FF] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-[#86868B] block mb-1">Grupo</label>
              <select
                name="grupo"
                required
                className="w-full bg-black/60 border border-white/[0.1] text-white text-xs px-3.5 py-2.5 rounded-xl focus:border-[#0A84FF] outline-none"
              >
                <option value="A">Grupo A</option>
                <option value="B">Grupo B</option>
                <option value="C">Grupo C</option>
                <option value="D">Grupo D</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-[#86868B] block mb-1">URL Escudo (Opcional)</label>
              <input
                type="url"
                name="escudoUrl"
                placeholder="https://..."
                className="w-full bg-black/60 border border-white/[0.1] text-white text-xs px-3.5 py-2.5 rounded-xl focus:border-[#0A84FF] outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-full font-bold text-white text-xs bg-[#0071E3] hover:bg-[#0077ED] shadow-sm transition-all"
          >
            Cadastrar Equipe
          </button>
        </form>
      </div>

      {/* Grid de Equipes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {equipes.map(eq => (
          <div key={eq.id} className="bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-5 flex items-center justify-between shadow-lg">
            <div>
              <span className="font-bold text-white text-sm block tracking-tight-apple">{eq.nomeCurto}</span>
              <span className="text-xs text-[#86868B]">Grupo {eq.grupo} • {eq.totalAtletas}/12 atletas</span>
            </div>
            <span className="bg-white/[0.06] text-white text-xs font-semibold px-2.5 py-1 rounded-full border border-white/[0.08]">
              Grupo {eq.grupo}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
