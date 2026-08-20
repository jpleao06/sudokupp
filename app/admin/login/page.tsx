'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginAdminAction } from '@/actions/auth-actions';
import { Lock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCarregando(true);
    setErro(null);

    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);

    const res = await loginAdminAction(formData);
    setCarregando(false);

    if (res.sucesso) {
      router.push('/admin');
    } else {
      setErro(res.erro || 'Falha ao autenticar.');
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-[#121215]/90 border border-white/[0.08] rounded-3xl p-8 shadow-2xl space-y-6">
        <Link href="/" className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#86868B] hover:text-white">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Site Público</span>
        </Link>

        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/[0.1] text-white mx-auto flex items-center justify-center font-black">
            <Lock className="w-5 h-5 text-[#0A84FF]" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight-apple">Painel Admin</h1>
          <p className="text-xs text-[#86868B]">Acesso restrito ao campeonato</p>
        </div>

        {erro && (
          <div className="p-3 bg-[#FF453A]/10 border border-[#FF453A]/30 rounded-2xl text-[#FF453A] text-xs font-medium text-center">
            {erro}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-[#86868B] block mb-1.5">Usuário ou E-mail</label>
            <input
              type="text"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Leão ou Gaba"
              className="w-full bg-black/60 border border-white/[0.1] text-white text-xs px-4 py-3 rounded-2xl focus:border-[#0A84FF] outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#86868B] block mb-1.5">Senha</label>
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-black/60 border border-white/[0.1] text-white text-xs px-4 py-3 rounded-2xl focus:border-[#0A84FF] outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={carregando}
            className="w-full py-3.5 rounded-full font-bold text-white text-xs bg-[#0071E3] hover:bg-[#0077ED] shadow-md shadow-blue-500/20 transition-all active:scale-95"
          >
            {carregando ? 'Entrando...' : 'Entrar no Painel'}
          </button>
        </form>
      </div>
    </div>
  );
}
