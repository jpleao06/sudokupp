import { prisma } from '@/lib/prisma/client';
import { obterClassificacaoGrupos } from './estatisticas-service';
import {
  verificarFaseGruposCompleta,
  gerarParticipantesQuartas,
  determinarCruzamentosQuartas,
  determinarCruzamentoSemifinaisOpcaoA,
  determinarCruzamentoFinal,
} from '@/lib/sudokup-engine/mata-mata';
import { DadosPartidaEngine, FasePartida, StatusPartida } from '@/lib/sudokup-engine/types';

export async function sincronizarMataMata(edicaoId?: string) {
  const edicaoAtiva = edicaoId
    ? await prisma.edicao.findUnique({ where: { id: edicaoId } })
    : await prisma.edicao.findFirst({ where: { ativa: true } });

  if (!edicaoAtiva) return;

  const classificacoes = await obterClassificacaoGrupos(edicaoAtiva.id);
  
  const partidasGrupos = await prisma.partida.findMany({
    where: { edicaoId: edicaoAtiva.id, fase: 'GRUPOS' },
  });

  const faseGruposConcluida = verificarFaseGruposCompleta(
    classificacoes,
    partidasGrupos.map(p => ({
      id: p.id,
      fase: p.fase as FasePartida,
      equipeCasaId: p.equipeCasaId,
      equipeVisitanteId: p.equipeVisitanteId,
      status: p.status as StatusPartida,
      dataHora: p.dataHora,
      houvePenaltis: p.houvePenaltis,
    }))
  );

  const dataDomingo = '2026-08-23';
  const localOficial = 'Quadra Poliesportiva SQSW 101';

  if (faseGruposConcluida) {
    const quartasExistentes = await prisma.partida.findMany({
      where: { edicaoId: edicaoAtiva.id, fase: 'QUARTAS' },
    });

    if (quartasExistentes.length === 0) {
      const classificados = gerarParticipantesQuartas(classificacoes);
      const cruzamentosQF = determinarCruzamentosQuartas(classificados);

      const horariosQuartas: Record<string, { horario: string; fim: string }> = {
        QF1: { horario: '10:40', fim: '11:20' },
        QF2: { horario: '13:00', fim: '13:40' },
        QF3: { horario: '13:40', fim: '14:20' },
        QF4: { horario: '14:20', fim: '15:00' },
      };

      for (const qf of cruzamentosQF) {
        const infoHorario = horariosQuartas[qf.chaveIdentificador];
        const dataHora = new Date(`${dataDomingo}T${infoHorario.horario}:00-03:00`);

        await prisma.partida.create({
          data: {
            edicaoId: edicaoAtiva.id,
            fase: 'QUARTAS',
            chaveIdentificador: qf.chaveIdentificador,
            equipeCasaId: qf.equipeCasaId,
            equipeVisitanteId: qf.equipeVisitanteId,
            duracaoPeriodo: '2x15m',
            dataHora,
            local: `${localOficial} • ${infoHorario.horario} às ${infoHorario.fim}`,
            status: 'AGENDADA',
          },
        });
      }
    }
  }

  // 2. Semifinais
  const quartasPartidas = await prisma.partida.findMany({
    where: { edicaoId: edicaoAtiva.id, fase: 'QUARTAS' },
  });

  const partidasEngineQF: DadosPartidaEngine[] = quartasPartidas.map(p => ({
    id: p.id,
    fase: p.fase as FasePartida,
    chaveIdentificador: p.chaveIdentificador,
    equipeCasaId: p.equipeCasaId,
    equipeVisitanteId: p.equipeVisitanteId,
    vencedorId: p.vencedorId,
    status: p.status as StatusPartida,
    dataHora: p.dataHora,
    houvePenaltis: p.houvePenaltis,
  }));

  const semisOpcaoA = determinarCruzamentoSemifinaisOpcaoA(partidasEngineQF);

  if (semisOpcaoA.sf1.pronto && semisOpcaoA.sf2.pronto) {
    const semisExistentes = await prisma.partida.findMany({
      where: { edicaoId: edicaoAtiva.id, fase: 'SEMIFINAL' },
    });

    if (semisExistentes.length === 0) {
      await prisma.partida.create({
        data: {
          edicaoId: edicaoAtiva.id,
          fase: 'SEMIFINAL',
          chaveIdentificador: 'SF1',
          equipeCasaId: semisOpcaoA.sf1.equipeCasaId!,
          equipeVisitanteId: semisOpcaoA.sf1.equipeVisitanteId!,
          duracaoPeriodo: '2x20m',
          dataHora: new Date(`${dataDomingo}T15:00:00-03:00`),
          local: `${localOficial} • 15:00 às 15:50 (2x20m)`,
          status: 'AGENDADA',
        },
      });

      await prisma.partida.create({
        data: {
          edicaoId: edicaoAtiva.id,
          fase: 'SEMIFINAL',
          chaveIdentificador: 'SF2',
          equipeCasaId: semisOpcaoA.sf2.equipeCasaId!,
          equipeVisitanteId: semisOpcaoA.sf2.equipeVisitanteId!,
          duracaoPeriodo: '2x20m',
          dataHora: new Date(`${dataDomingo}T15:50:00-03:00`),
          local: `${localOficial} • 15:50 às 16:40 (2x20m)`,
          status: 'AGENDADA',
        },
      });
    }
  }

  // 3. Grande Final
  const semisPartidas = await prisma.partida.findMany({
    where: { edicaoId: edicaoAtiva.id, fase: 'SEMIFINAL' },
  });

  const partidasEngineSF: DadosPartidaEngine[] = semisPartidas.map(p => ({
    id: p.id,
    fase: p.fase as FasePartida,
    chaveIdentificador: p.chaveIdentificador,
    equipeCasaId: p.equipeCasaId,
    equipeVisitanteId: p.equipeVisitanteId,
    vencedorId: p.vencedorId,
    status: p.status as StatusPartida,
    dataHora: p.dataHora,
    houvePenaltis: p.houvePenaltis,
  }));

  const cruzamentoFinal = determinarCruzamentoFinal(partidasEngineSF);

  if (cruzamentoFinal.final.pronto) {
    const finalExistente = await prisma.partida.findFirst({
      where: { edicaoId: edicaoAtiva.id, fase: 'FINAL' },
    });

    if (!finalExistente) {
      await prisma.partida.create({
        data: {
          edicaoId: edicaoAtiva.id,
          fase: 'FINAL',
          chaveIdentificador: 'FINAL',
          equipeCasaId: cruzamentoFinal.final.equipeCasaId!,
          equipeVisitanteId: cruzamentoFinal.final.equipeVisitanteId!,
          duracaoPeriodo: '2x20m',
          dataHora: new Date(`${dataDomingo}T16:40:00-03:00`),
          local: `${localOficial} • 16:40 às 17:30 (2x20m)`,
          status: 'AGENDADA',
        },
      });
    }
  }
}

export async function obterChaveamentoMataMata(edicaoId?: string) {
  const edicaoAtiva = edicaoId
    ? await prisma.edicao.findUnique({ where: { id: edicaoId } })
    : await prisma.edicao.findFirst({ where: { ativa: true } });

  if (!edicaoAtiva) return { quartas: [], semifinal: [], final: null };

  const quartas = await prisma.partida.findMany({
    where: { edicaoId: edicaoAtiva.id, fase: 'QUARTAS' },
    include: { equipeCasa: true, equipeVisitante: true, vencedor: true },
    orderBy: { chaveIdentificador: 'asc' },
  });

  const semifinal = await prisma.partida.findMany({
    where: { edicaoId: edicaoAtiva.id, fase: 'SEMIFINAL' },
    include: { equipeCasa: true, equipeVisitante: true, vencedor: true },
    orderBy: { chaveIdentificador: 'asc' },
  });

  const final = await prisma.partida.findFirst({
    where: { edicaoId: edicaoAtiva.id, fase: 'FINAL' },
    include: { equipeCasa: true, equipeVisitante: true, vencedor: true },
  });

  return { quartas, semifinal, final };
}
