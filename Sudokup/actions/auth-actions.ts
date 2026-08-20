'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma/client';

export async function loginAdminAction(formData: FormData) {
  const loginInput = (formData.get('login') || formData.get('email')) as string;
  const password = (formData.get('password') as string) || '';

  if (!loginInput || !password) {
    return { sucesso: false, erro: 'Preencha o usuário e a senha.' };
  }

  const cleanUser = loginInput.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // Contas autorizadas
  const adminsAutorizados = [
    { usuario: 'leao', email: 'leao@sudokup.com.br', senha: 'Fluminense02*', nome: 'Leão' },
    { usuario: 'gaba', email: 'gaba@sudokup.com.br', senha: 'Fluminense02*', nome: 'Gaba' },
    { usuario: 'admin', email: 'admin@sudokup.com.br', senha: 'Fluminense02*', nome: 'Admin' },
  ];

  const adminEncontrado = adminsAutorizados.find(
    a => (a.usuario === cleanUser || a.email.toLowerCase() === cleanUser || cleanUser.includes(a.usuario)) && password === a.senha
  );

  let autenticado = !!adminEncontrado;
  let nomeAdmin = adminEncontrado?.nome || 'Administrador';

  if (!autenticado) {
    try {
      const dbAdmin = await prisma.administrador.findFirst({
        where: {
          OR: [
            { email: { equals: loginInput.trim() } },
            { nome: { equals: loginInput.trim() } },
          ],
        },
      });
      if (dbAdmin && dbAdmin.senhaHash === password) {
        autenticado = true;
        nomeAdmin = dbAdmin.nome;
      }
    } catch (e) {
      // fallback
    }
  }

  if (autenticado) {
    const cookieStore = cookies();
    cookieStore.set('sudokup_admin_session', JSON.stringify({ autenticado: true, nome: nomeAdmin, user: cleanUser }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 7 dias
      path: '/',
    });

    return { sucesso: true, nome: nomeAdmin };
  }

  return { sucesso: false, erro: 'Usuário ou senha incorretos.' };
}

export async function logoutAdminAction() {
  const cookieStore = cookies();
  cookieStore.delete('sudokup_admin_session');
  redirect('/admin/login');
}
