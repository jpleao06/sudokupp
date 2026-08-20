import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Atualizando Seed com as 15 Equipes Oficiais e Tabela do SUDOKUP 4ª Edição...');

  // Limpar dados anteriores
  await prisma.suspensao.deleteMany();
  await prisma.cartao.deleteMany();
  await prisma.gol.deleteMany();
  await prisma.partida.deleteMany();
  await prisma.atleta.deleteMany();
  await prisma.participacaoEquipe.deleteMany();
  await prisma.equipe.deleteMany();
  await prisma.edicao.deleteMany();

  const dataSabado = '2026-08-22';
  const dataDomingo = '2026-08-23';
  const localOficial = 'Quadra Poliesportiva SQSW 101';

  // 1. Criar Edição 4 Oficial
  const edicao = await prisma.edicao.create({
    data: {
      numero: 4,
      nome: 'SUDOKUP — 4ª Edição',
      slug: 'sudokup-4',
      descricao: 'Campeonato Oficial de Futsal Amador de Brasília/DF',
      local: localOficial,
      dataInicio: new Date(`${dataSabado}T08:30:00-03:00`),
      dataFim: new Date(`${dataDomingo}T18:00:00-03:00`),
      status: 'EM_ANDAMENTO',
      ativa: true,
    },
  });

  // 2. As 15 Equipes Oficiais do SUDOKUP 4ª Edição
  const gruposEquipesOficiais = {
    A: [
      { seed: 1, tag: 'A1', nome: 'Antigol', nomeCurto: 'Antigol', slug: 'antigol', escudoUrl: '/escudos/antigol.png' },
      { seed: 2, tag: 'A2', nome: 'Real 15', nomeCurto: 'Real 15', slug: 'real-15', escudoUrl: '/escudos/real-15.png' },
      { seed: 3, tag: 'A3', nome: 'ADB B', nomeCurto: 'ADB B', slug: 'adb-b', escudoUrl: '/escudos/adb-b.png' },
      { seed: 4, tag: 'A4', nome: 'Politeama', nomeCurto: 'Politeama', slug: 'politeama', escudoUrl: '/escudos/politeama.png' },
    ],
    B: [
      { seed: 1, tag: 'B1', nome: 'Elenco Club', nomeCurto: 'Elenco Club', slug: 'elenco-club', escudoUrl: '/escudos/elenco-club.png' },
      { seed: 2, tag: 'B2', nome: 'DF Titans', nomeCurto: 'DF Titans', slug: 'df-titans', escudoUrl: '/escudos/df-titans.png' },
      { seed: 3, tag: 'B3', tagNome: 'ADB C', nome: 'ADB C', nomeCurto: 'ADB C', slug: 'adb-c', escudoUrl: '/escudos/adb-c.png' },
      { seed: 4, tag: 'B4', nome: 'Belterra 291', nomeCurto: 'Belterra 291', slug: 'belterra-291', escudoUrl: '/escudos/belterra-291.png' },
    ],
    C: [
      { seed: 1, tag: 'C1', nome: 'BSBCombat FC', nomeCurto: 'BSBCombat', slug: 'bsbcombat-fc', escudoUrl: '/escudos/bsbcombat-fc.png' },
      { seed: 2, tag: 'C2', nome: 'Lokomotiva Arniqueiras', nomeCurto: 'Lokomotiva', slug: 'lokomotiva-arniqueiras', escudoUrl: '/escudos/lokomotiva-arniqueiras.png' },
      { seed: 3, tag: 'C3', nome: 'Dínamo de Bagrev', nomeCurto: 'Dínamo Bagrev', slug: 'dinamo-de-bagrev', escudoUrl: '/escudos/dinamo-de-bagrev.png' },
      // C4 é VAGA (Grupo C com 3 equipes)
    ],
    D: [
      { seed: 1, tag: 'D1', nome: 'ADB A', nomeCurto: 'ADB A', slug: 'adb-a', escudoUrl: '/escudos/adb.png' },
      { seed: 2, tag: 'D2', nome: 'Aston Bíblia', nomeCurto: 'Aston Bíblia', slug: 'aston-biblia', escudoUrl: '/escudos/aston-biblia.png' },
      { seed: 3, tag: 'D3', nome: 'Asa Sul All Stars', nomeCurto: 'Asa Sul', slug: 'asa-sul-all-stars', escudoUrl: '/escudos/asa-sul-all-stars.png' },
      { seed: 4, tag: 'D4', nome: 'Mentirinhas FP', nomeCurto: 'Mentirinhas', slug: 'mentirinhas-fp', escudoUrl: '/escudos/mentirinhas-fp.png' },
    ],
  };

  const equipesMap: Record<string, string> = {};

  for (const [grupo, times] of Object.entries(gruposEquipesOficiais)) {
    for (const t of times) {
      const equipe = await prisma.equipe.create({
        data: {
          nome: t.nome,
          nomeCurto: t.nomeCurto,
          slug: t.slug,
          escudoUrl: t.escudoUrl,
        },
      });

      equipesMap[t.tag] = equipe.id;

      const participacao = await prisma.participacaoEquipe.create({
        data: {
          edicaoId: edicao.id,
          equipeId: equipe.id,
          grupo,
          seed: t.seed,
        },
      });

      const elencosOficiais: Record<string, string[]> = {
        'real-15': [
          "Bernardo Aquino", "Bruno Lustz", "Vitor Sampaio", "Rafael Emrich",
          "Felipe Morais", "Henrique", "Leonardo Lume", "João Vitor",
          "Enzo Albuquerque", "Eduardo Tavares"
        ],
        'politeama': [
          "Gui Coutinho", "Vinicius Amora", "Lucas B", "Kenzo", "Bruno",
          "Gabriel Esteves", "João Gaúcho", "Danilo Kista", "João Zayat",
          "Arthur", "Mat", "Rech"
        ],
        'mentirinhas-fp': [
          "Tuiba", "Lucca", "Murilo", "Fleming", "Joãozinho",
          "Rafinha", "Léo", "Bezin", "Arthur", "Paulo"
        ],
        'dinamo-de-bagrev': [
          "Dias", "Tuzin", "Queiroga", "Artur", "Palermo",
          "Arthur Adriano", "João Leão", "Moura", "Caio", "Arthur", "Heitor", "Barros"
        ],
        'antigol': [
          "Teto", "Volpi", "Choco", "Luiz", "Jhonny", "Fernandão",
          "Thomas Werneck", "João Pedro", "Mateus", "Gabriel Almeida",
          "Mateus Ferreira", "João Loco"
        ],
        'belterra-291': [
          "Rafael Motta", "Lorenzo Ciocca", "Afonso Maia", "João Vinícius",
          "Tiago Albuquerque", "Lucas Othon", "Lucas Carvalho"
        ],
        'aston-biblia': [
          "Guilherme Mendes", "Felipe Coimbra", "Júlio Almeida", "Jonas Almeida",
          "Mateus Moraes", "Luis Fernando", "Enzo Moura", "Marcos Felipe Freitas",
          "Allan Gouveia", "André Ventura"
        ],
      };

      const listaAtletas = elencosOficiais[t.slug] || [
        'Jogador 1', 'Jogador 2', 'Jogador 3', 'Jogador 4',
        'Jogador 5', 'Jogador 6', 'Jogador 7', 'Jogador 8',
      ];

      for (let i = 0; i < listaAtletas.length; i++) {
        await prisma.atleta.create({
          data: {
            participacaoId: participacao.id,
            nome: listaAtletas[i].startsWith('Jogador') ? `${listaAtletas[i]} (${t.nomeCurto})` : listaAtletas[i],
            numeroCamisa: i + 1,
          },
        });
      }
    }
  }

  console.log('✅ 15 Equipes Oficiais Cadastradas!');

  // 3. Tabela Oficial de Jogos (Fase de Grupos)
  const tabelaJogosOficial = [
    // DIA 1 — SÁBADO (22 de Agosto) / Manhã
    { data: dataSabado, horario: '08:30', fim: '09:10', fase: 'GRUPOS', grupo: 'A', rodada: 1, casa: 'A1', visitante: 'A2' }, // Antigol x Real 15
    { data: dataSabado, horario: '09:10', fim: '09:50', fase: 'GRUPOS', grupo: 'A', rodada: 1, casa: 'A3', visitante: 'A4' }, // ADB B x Politeama
    { data: dataSabado, horario: '09:50', fim: '10:30', fase: 'GRUPOS', grupo: 'B', rodada: 1, casa: 'B1', visitante: 'B2' }, // Elenco Club x DF Titans
    { data: dataSabado, horario: '10:30', fim: '11:10', fase: 'GRUPOS', grupo: 'B', rodada: 1, casa: 'B3', visitante: 'B4' }, // ADB C x Belterra 291
    { data: dataSabado, horario: '11:10', fim: '11:50', fase: 'GRUPOS', grupo: 'C', rodada: 1, casa: 'C1', visitante: 'C2' }, // BSBCombat x Lokomotiva
    // C3 x C4 (VAGA) - Não ocorre

    // DIA 1 — SÁBADO (22 de Agosto) / Tarde
    { data: dataSabado, horario: '14:00', fim: '14:40', fase: 'GRUPOS', grupo: 'D', rodada: 1, casa: 'D1', visitante: 'D2' }, // ADB A x Aston Bíblia
    { data: dataSabado, horario: '14:40', fim: '15:20', fase: 'GRUPOS', grupo: 'D', rodada: 1, casa: 'D3', visitante: 'D4' }, // Asa Sul x Mentirinhas
    { data: dataSabado, horario: '15:20', fim: '16:00', fase: 'GRUPOS', grupo: 'A', rodada: 2, casa: 'A1', visitante: 'A3' }, // Antigol x ADB B
    { data: dataSabado, horario: '16:00', fim: '16:40', fase: 'GRUPOS', grupo: 'A', rodada: 2, casa: 'A2', visitante: 'A4' }, // Real 15 x Politeama
    { data: dataSabado, horario: '16:40', fim: '17:20', fase: 'GRUPOS', grupo: 'B', rodada: 2, casa: 'B1', visitante: 'B3' }, // Elenco Club x ADB C
    { data: dataSabado, horario: '17:20', fim: '18:00', fase: 'GRUPOS', grupo: 'B', rodada: 2, casa: 'B2', visitante: 'B4' }, // DF Titans x Belterra 291

    // DIA 2 — DOMINGO (23 de Agosto) / Manhã
    { data: dataDomingo, horario: '08:00', fim: '08:40', fase: 'GRUPOS', grupo: 'C', rodada: 2, casa: 'C1', visitante: 'C3' }, // BSBCombat x Dínamo Bagrev
    // C2 x C4 (VAGA) - Não ocorre
    { data: dataDomingo, horario: '09:20', fim: '10:00', fase: 'GRUPOS', grupo: 'D', rodada: 2, casa: 'D1', visitante: 'D3' }, // ADB A x Asa Sul
    { data: dataDomingo, horario: '10:00', fim: '10:40', fase: 'GRUPOS', grupo: 'D', rodada: 2, casa: 'D2', visitante: 'D4' }, // Aston Bíblia x Mentirinhas
  ];

  for (const j of tabelaJogosOficial) {
    const dataHora = new Date(`${j.data}T${j.horario}:00-03:00`);
    await prisma.partida.create({
      data: {
        edicaoId: edicao.id,
        fase: j.fase,
        grupo: j.grupo,
        rodada: j.rodada,
        equipeCasaId: equipesMap[j.casa],
        equipeVisitanteId: equipesMap[j.visitante],
        duracaoPeriodo: '2x15m',
        dataHora,
        local: `${localOficial} • ${j.horario} às ${j.fim}`,
        status: 'AGENDADA',
      },
    });
  }

  console.log(`✅ 14 Partidas Oficiais da Fase de Grupos criadas nos horários exatos!`);
  console.log('🏁 Seed concluído com sucesso!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
