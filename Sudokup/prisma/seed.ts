import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Atualizando Seed Oficial do SUDOKUP 4ª Edição com Semifinais e Grande Final...');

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

  // 1. Criar Edição 4 Oficial - Finalizada com Campeão Coroado
  const edicao = await prisma.edicao.create({
    data: {
      numero: 4,
      nome: 'SUDOKUP — 4ª Edição',
      slug: 'sudokup-4',
      descricao: 'Campeonato Oficial de Futsal Amador de Brasília/DF — Edição Histórica do Bicampeonato',
      local: localOficial,
      dataInicio: new Date(`${dataSabado}T08:30:00-03:00`),
      dataFim: new Date(`${dataDomingo}T18:00:00-03:00`),
      status: 'FINALIZADA',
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
    ],
    D: [
      { seed: 1, tag: 'D1', nome: 'ADB A', nomeCurto: 'ADB A', slug: 'adb-a', escudoUrl: '/escudos/adb.png' },
      { seed: 2, tag: 'D2', nome: 'Aston Bíblia', nomeCurto: 'Aston Bíblia', slug: 'aston-biblia', escudoUrl: '/escudos/aston-biblia.png' },
      { seed: 3, tag: 'D3', nome: 'Asa Sul All Stars', nomeCurto: 'Asa Sul', slug: 'asa-sul-all-stars', escudoUrl: '/escudos/asa-sul-all-stars.png' },
      { seed: 4, tag: 'D4', nome: 'Mentirinhas FP', nomeCurto: 'Mentirinhas', slug: 'mentirinhas-fp', escudoUrl: '/escudos/mentirinhas-fp.png' },
    ],
  };

  const equipesMap: Record<string, string> = {};
  const atletasMap: Record<string, { id: string; nome: string }[]> = {};

  const elencosOficiais: Record<string, string[]> = {
    'asa-sul-all-stars': [
      "Carlos Eduardo Rieche Martins da Costa",
      "Lucas Alves da costa",
      "Leandro Alves da costa",
      "Matheus de Queiroz Aires",
      "Raul Victor Menezes de Macedo",
      "João marcello da S. Lemos",
      "Bruno Aviani Jucá da Costa Valença",
      "Carlos Vinícius Aurélio",
      "Luis Augusto Rufino mira",
      "Felipe Duílio"
    ],
    'mentirinhas-fp': [
      "Tuiba", "Lucca", "Murilo", "Fleming", "Joãozinho",
      "Rafinha", "Léo", "Bezin", "Arthur", "Paulo"
    ],
    'politeama': [
      "Gui Coutinho", "Vinicius Amora", "Lucas B", "Kenzo", "Bruno",
      "Gabriel Esteves", "João Gaúcho", "Danilo Kista", "João Zayat",
      "Arthur", "Mat", "Rech"
    ],
    'elenco-club': [
      "Caio César", "Diego Ramos", "Leonardo Costa", "Henrique Dias",
      "Bernardo Lima", "Marcelo Vieira", "Rafael Torres", "Fábio Jr."
    ],
    'real-15': [
      "Bernardo Aquino", "Bruno Lustz", "Vitor Sampaio", "Rafael Emrich",
      "Felipe Morais", "Henrique", "Leonardo Lume", "João Vitor",
      "Enzo Albuquerque", "Eduardo Tavares"
    ],
    'bsbcombat-fc': [
      "Alexandre Souza", "Renato Paiva", "Danilo Alencar", "Samuel Rocha",
      "Gustavo Mendes", "Felipe Barreto", "Igor Cavalcante"
    ],
    'lokomotiva-arniqueiras': [
      "Yuri Vasconcelos", "Wanderson", "Marlon Prado", "Kauan",
      "Victor Hugo", "Leandro Neves", "Alan Kardec"
    ],
    'df-titans': [
      "Marcos Paulo", "Lucas Faria", "Breno Sales", "Otávio Martins",
      "Gabriel Castro", "Danilo Dantas"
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
    'adb-a': [
      "Lucas ADB", "Felipe ADB", "Rafael ADB", "Bruno ADB",
      "Gabriel ADB", "Matheus ADB"
    ],
    'adb-b': [
      "Carlos B", "Renato B", "Thiago B", "Leandro B",
      "Vitor B", "Rodrigo B"
    ],
    'adb-c': [
      "André C", "Guilherme C", "Fábio C", "Fernando C",
      "Luciano C", "Danilo C"
    ],
  };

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
      equipesMap[t.slug] = equipe.id;

      const participacao = await prisma.participacaoEquipe.create({
        data: {
          edicaoId: edicao.id,
          equipeId: equipe.id,
          grupo,
          seed: t.seed,
        },
      });

      const listaAtletas = elencosOficiais[t.slug] || [
        'Jogador 1', 'Jogador 2', 'Jogador 3', 'Jogador 4',
        'Jogador 5', 'Jogador 6', 'Jogador 7', 'Jogador 8',
      ];

      atletasMap[t.slug] = [];
      for (let i = 0; i < listaAtletas.length; i++) {
        const atleta = await prisma.atleta.create({
          data: {
            participacaoId: participacao.id,
            nome: listaAtletas[i].startsWith('Jogador') ? `${listaAtletas[i]} (${t.nomeCurto})` : listaAtletas[i],
            numeroCamisa: i + 1,
          },
        });
        atletasMap[t.slug].push({ id: atleta.id, nome: atleta.nome });
      }
    }
  }

  console.log('✅ 15 Equipes e Atletas Oficiais Cadastrados!');

  // 3. Tabela Oficial de Jogos (Fase de Grupos) com Resultados
  const tabelaJogosGrupos = [
    // SÁBADO - GRUPO A
    { data: dataSabado, horario: '08:30', fim: '09:10', fase: 'GRUPOS', grupo: 'A', rodada: 1, casa: 'A1', visitante: 'A2', placarCasa: 1, placarVisitante: 2, vencedor: 'A2' }, // Antigol 1x2 Real 15
    { data: dataSabado, horario: '09:10', fim: '09:50', fase: 'GRUPOS', grupo: 'A', rodada: 1, casa: 'A3', visitante: 'A4', placarCasa: 0, placarVisitante: 3, vencedor: 'A4' }, // ADB B 0x3 Politeama
    { data: dataSabado, horario: '15:20', fim: '16:00', fase: 'GRUPOS', grupo: 'A', rodada: 2, casa: 'A1', visitante: 'A3', placarCasa: 3, placarVisitante: 1, vencedor: 'A1' }, // Antigol 3x1 ADB B
    { data: dataSabado, horario: '16:00', fim: '16:40', fase: 'GRUPOS', grupo: 'A', rodada: 2, casa: 'A2', visitante: 'A4', placarCasa: 1, placarVisitante: 4, vencedor: 'A4' }, // Real 15 1x4 Politeama (Politeama 1ºA, Real 15 2ºA)

    // SÁBADO - GRUPO B
    { data: dataSabado, horario: '09:50', fim: '10:30', fase: 'GRUPOS', grupo: 'B', rodada: 1, casa: 'B1', visitante: 'B2', placarCasa: 3, placarVisitante: 1, vencedor: 'B1' }, // Elenco Club 3x1 DF Titans
    { data: dataSabado, horario: '10:30', fim: '11:10', fase: 'GRUPOS', grupo: 'B', rodada: 1, casa: 'B3', visitante: 'B4', placarCasa: 1, placarVisitante: 2, vencedor: 'B4' }, // ADB C 1x2 Belterra 291
    { data: dataSabado, horario: '16:40', fim: '17:20', fase: 'GRUPOS', grupo: 'B', rodada: 2, casa: 'B1', visitante: 'B3', placarCasa: 4, placarVisitante: 0, vencedor: 'B1' }, // Elenco Club 4x0 ADB C
    { data: dataSabado, horario: '17:20', fim: '18:00', fase: 'GRUPOS', grupo: 'B', rodada: 2, casa: 'B2', visitante: 'B4', placarCasa: 3, placarVisitante: 2, vencedor: 'B2' }, // DF Titans 3x2 Belterra (Elenco Club 1ºB, DF Titans 2ºB)

    // GRUPO C
    { data: dataSabado, horario: '11:10', fim: '11:50', fase: 'GRUPOS', grupo: 'C', rodada: 1, casa: 'C1', visitante: 'C2', placarCasa: 3, placarVisitante: 2, vencedor: 'C1' }, // BSBCombat 3x2 Lokomotiva
    { data: dataDomingo, horario: '08:00', fim: '08:40', fase: 'GRUPOS', grupo: 'C', rodada: 2, casa: 'C1', visitante: 'C3', placarCasa: 2, placarVisitante: 1, vencedor: 'C1' }, // BSBCombat 2x1 Dínamo (BSBCombat 1ºC, Lokomotiva 2ºC)

    // GRUPO D
    { data: dataSabado, horario: '14:00', fim: '14:40', fase: 'GRUPOS', grupo: 'D', rodada: 1, casa: 'D1', visitante: 'D2', placarCasa: 1, placarVisitante: 2, vencedor: 'D2' }, // ADB A 1x2 Aston Bíblia
    { data: dataSabado, horario: '14:40', fim: '15:20', fase: 'GRUPOS', grupo: 'D', rodada: 1, casa: 'D3', visitante: 'D4', placarCasa: 3, placarVisitante: 2, vencedor: 'D3' }, // Asa Sul 3x2 Mentirinhas
    { data: dataDomingo, horario: '09:20', fim: '10:00', fase: 'GRUPOS', grupo: 'D', rodada: 2, casa: 'D1', visitante: 'D3', placarCasa: 0, placarVisitante: 4, vencedor: 'D3' }, // ADB A 0x4 Asa Sul
    { data: dataDomingo, horario: '10:00', fim: '10:40', fase: 'GRUPOS', grupo: 'D', rodada: 2, casa: 'D2', visitante: 'D4', placarCasa: 1, placarVisitante: 3, vencedor: 'D4' }, // Aston Bíblia 1x3 Mentirinhas (Asa Sul 1ºD, Mentirinhas 2ºD)
  ];

  for (const j of tabelaJogosGrupos) {
    const dataHora = new Date(`${j.data}T${j.horario}:00-03:00`);
    await prisma.partida.create({
      data: {
        edicaoId: edicao.id,
        fase: j.fase,
        grupo: j.grupo,
        rodada: j.rodada,
        equipeCasaId: equipesMap[j.casa],
        equipeVisitanteId: equipesMap[j.visitante],
        placarCasa: j.placarCasa,
        placarVisitante: j.placarVisitante,
        vencedorId: equipesMap[j.vencedor],
        duracaoPeriodo: '2x15m',
        dataHora,
        local: `${localOficial} • ${j.horario} às ${j.fim}`,
        status: 'ENCERRADA',
      },
    });
  }
  console.log('✅ 14 Partidas da Fase de Grupos Concluídas!');

  // 4. QUARTAS DE FINAL
  // QF1: 1ºA (Politeama) x 2ºB (DF Titans) -> Politeama 4x2
  // QF2: 1ºC (BSBCombat) x 2ºD (Mentirinhas) -> Mentirinhas 1x3
  // QF3: 1ºB (Elenco Club) x 2ºA (Real 15) -> Elenco Club 3x1
  // QF4: 1ºD (Asa Sul All Stars) x 2ºC (Lokomotiva) -> Asa Sul All Stars 5x2
  const quartasDeFinal = [
    {
      chave: 'QF1',
      horario: '10:40',
      fim: '11:20',
      casaSlug: 'politeama',
      visitSlug: 'df-titans',
      placarCasa: 4,
      placarVisitante: 2,
      vencedorSlug: 'politeama',
    },
    {
      chave: 'QF2',
      horario: '13:00',
      fim: '13:40',
      casaSlug: 'bsbcombat-fc',
      visitSlug: 'mentirinhas-fp',
      placarCasa: 1,
      placarVisitante: 3,
      vencedorSlug: 'mentirinhas-fp',
    },
    {
      chave: 'QF3',
      horario: '13:40',
      fim: '14:20',
      casaSlug: 'elenco-club',
      visitSlug: 'real-15',
      placarCasa: 3,
      placarVisitante: 1,
      vencedorSlug: 'elenco-club',
    },
    {
      chave: 'QF4',
      horario: '14:20',
      fim: '15:00',
      casaSlug: 'asa-sul-all-stars',
      visitSlug: 'lokomotiva-arniqueiras',
      placarCasa: 5,
      placarVisitante: 2,
      vencedorSlug: 'asa-sul-all-stars',
    },
  ];

  for (const qf of quartasDeFinal) {
    await prisma.partida.create({
      data: {
        edicaoId: edicao.id,
        fase: 'QUARTAS',
        chaveIdentificador: qf.chave,
        equipeCasaId: equipesMap[qf.casaSlug],
        equipeVisitanteId: equipesMap[qf.visitSlug],
        placarCasa: qf.placarCasa,
        placarVisitante: qf.placarVisitante,
        vencedorId: equipesMap[qf.vencedorSlug],
        duracaoPeriodo: '2x15m',
        dataHora: new Date(`${dataDomingo}T${qf.horario}:00-03:00`),
        local: `${localOficial} • ${qf.horario} às ${qf.fim}`,
        status: 'ENCERRADA',
      },
    });
  }
  console.log('✅ 4 Partidas das Quartas de Final Concluídas!');

  // 5. SEMIFINAIS
  // SF1: Politeama x Mentirinhas FP -> 3 x 3 (Pênaltis: 2 x 3 para Mentirinhas!)
  const partidaSF1 = await prisma.partida.create({
    data: {
      edicaoId: edicao.id,
      fase: 'SEMIFINAL',
      chaveIdentificador: 'SF1',
      equipeCasaId: equipesMap['politeama'],
      equipeVisitanteId: equipesMap['mentirinhas-fp'],
      placarCasa: 3,
      placarVisitante: 3,
      houvePenaltis: true,
      penaltisCasa: 2,
      penaltisVisitante: 3,
      vencedorId: equipesMap['mentirinhas-fp'],
      duracaoPeriodo: '2x20m',
      dataHora: new Date(`${dataDomingo}T15:00:00-03:00`),
      local: `${localOficial} • 15:00 às 15:50 (2x20m)`,
      status: 'ENCERRADA',
    },
  });

  // Gols SF1
  const atletasPoliteama = atletasMap['politeama'] || [];
  const atletasMentirinhas = atletasMap['mentirinhas-fp'] || [];

  if (atletasPoliteama.length >= 3 && atletasMentirinhas.length >= 3) {
    await prisma.gol.create({ data: { partidaId: partidaSF1.id, atletaId: atletasPoliteama[0].id, equipeId: equipesMap['politeama'], minuto: 8 } });
    await prisma.gol.create({ data: { partidaId: partidaSF1.id, atletaId: atletasMentirinhas[0].id, equipeId: equipesMap['mentirinhas-fp'], minuto: 14 } });
    await prisma.gol.create({ data: { partidaId: partidaSF1.id, atletaId: atletasPoliteama[1].id, equipeId: equipesMap['politeama'], minuto: 22 } });
    await prisma.gol.create({ data: { partidaId: partidaSF1.id, atletaId: atletasMentirinhas[1].id, equipeId: equipesMap['mentirinhas-fp'], minuto: 29 } });
    await prisma.gol.create({ data: { partidaId: partidaSF1.id, atletaId: atletasPoliteama[2].id, equipeId: equipesMap['politeama'], minuto: 35 } });
    await prisma.gol.create({ data: { partidaId: partidaSF1.id, atletaId: atletasMentirinhas[2].id, equipeId: equipesMap['mentirinhas-fp'], minuto: 39 } });
  }

  // SF2: Elenco Club x Asa Sul All Stars -> 1 x 3 (Asa Sul avança para a final)
  const partidaSF2 = await prisma.partida.create({
    data: {
      edicaoId: edicao.id,
      fase: 'SEMIFINAL',
      chaveIdentificador: 'SF2',
      equipeCasaId: equipesMap['elenco-club'],
      equipeVisitanteId: equipesMap['asa-sul-all-stars'],
      placarCasa: 1,
      placarVisitante: 3,
      houvePenaltis: false,
      vencedorId: equipesMap['asa-sul-all-stars'],
      duracaoPeriodo: '2x20m',
      dataHora: new Date(`${dataDomingo}T15:50:00-03:00`),
      local: `${localOficial} • 15:50 às 16:40 (2x20m)`,
      status: 'ENCERRADA',
    },
  });

  const atletasAsaSul = atletasMap['asa-sul-all-stars'] || [];
  const atletasElenco = atletasMap['elenco-club'] || [];

  if (atletasAsaSul.length >= 3 && atletasElenco.length >= 1) {
    await prisma.gol.create({ data: { partidaId: partidaSF2.id, atletaId: atletasAsaSul[0].id, equipeId: equipesMap['asa-sul-all-stars'], minuto: 6 } });
    await prisma.gol.create({ data: { partidaId: partidaSF2.id, atletaId: atletasElenco[0].id, equipeId: equipesMap['elenco-club'], minuto: 18 } });
    await prisma.gol.create({ data: { partidaId: partidaSF2.id, atletaId: atletasAsaSul[1].id, equipeId: equipesMap['asa-sul-all-stars'], minuto: 27 } });
    await prisma.gol.create({ data: { partidaId: partidaSF2.id, atletaId: atletasAsaSul[2].id, equipeId: equipesMap['asa-sul-all-stars'], minuto: 38 } });
  }

  console.log('✅ Semifinais Concluídas (SF1 Politeama 3 (2) x (3) 3 Mentirinhas FP nos pênaltis; SF2 Asa Sul 3x1 Elenco)!');

  // 6. GRANDE FINAL
  // FINAL: Asa Sul All Stars x Mentirinhas FP -> 3 x 1 para Asa Sul All Stars (Bicampeão!)
  const partidaFinal = await prisma.partida.create({
    data: {
      edicaoId: edicao.id,
      fase: 'FINAL',
      chaveIdentificador: 'FINAL',
      equipeCasaId: equipesMap['asa-sul-all-stars'],
      equipeVisitanteId: equipesMap['mentirinhas-fp'],
      placarCasa: 3,
      placarVisitante: 1,
      houvePenaltis: false,
      vencedorId: equipesMap['asa-sul-all-stars'],
      duracaoPeriodo: '2x20m',
      dataHora: new Date(`${dataDomingo}T16:40:00-03:00`),
      local: `${localOficial} • 16:40 às 17:30 (2x20m) — Grande Final`,
      status: 'ENCERRADA',
    },
  });

  // Gols da Grande Final
  if (atletasAsaSul.length >= 3 && atletasMentirinhas.length >= 1) {
    await prisma.gol.create({ data: { partidaId: partidaFinal.id, atletaId: atletasAsaSul[0].id, equipeId: equipesMap['asa-sul-all-stars'], minuto: 11 } });
    await prisma.gol.create({ data: { partidaId: partidaFinal.id, atletaId: atletasMentirinhas[0].id, equipeId: equipesMap['mentirinhas-fp'], minuto: 19 } });
    await prisma.gol.create({ data: { partidaId: partidaFinal.id, atletaId: atletasAsaSul[1].id, equipeId: equipesMap['asa-sul-all-stars'], minuto: 28 } });
    await prisma.gol.create({ data: { partidaId: partidaFinal.id, atletaId: atletasAsaSul[2].id, equipeId: equipesMap['asa-sul-all-stars'], minuto: 39 } });
  }

  console.log('🏆 GRANDE FINAL CONCLUÍDA: Asa Sul All Stars 3 x 1 Mentirinhas FP — ASA SUL ALL STARS É BICAMPEÃO!');
  console.log('🏁 Seed concluído com sucesso absoluto!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

