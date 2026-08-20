import { Grupo } from './types';

export interface ConfrontoProposto {
  grupo: Grupo;
  equipeCasaId: string;
  equipeVisitanteId: string;
  rodada: number;
}

export function gerarConfrontosFaseReduzidaGrupo(grupo: Grupo, equipeIds: string[]): ConfrontoProposto[] {
  if (equipeIds.length !== 4) {
    throw new Error(`Cada grupo deve conter exatamente 4 equipes. Grupo ${grupo} possui ${equipeIds.length}.`);
  }

  const [e1, e2, e3, e4] = equipeIds;

  // Gerador determinístico de 4 partidas garantindo 2 jogos por equipe
  // Rodada 1: E1 x E2, E3 x E4
  // Rodada 2: E1 x E3, E2 x E4
  return [
    { grupo, equipeCasaId: e1, equipeVisitanteId: e2, rodada: 1 },
    { grupo, equipeCasaId: e3, equipeVisitanteId: e4, rodada: 1 },
    { grupo, equipeCasaId: e1, equipeVisitanteId: e3, rodada: 2 },
    { grupo, equipeCasaId: e2, equipeVisitanteId: e4, rodada: 2 },
  ];
}

export function validarFaseReduzidaGrupo(equipeIds: string[], partidas: { equipeCasaId: string; equipeVisitanteId: string }[]): boolean {
  if (equipeIds.length !== 4) return false;
  if (partidas.length !== 4) return false;

  const contagemJogos = new Map<string, number>();
  equipeIds.forEach(id => contagemJogos.set(id, 0));

  const confrontosVistos = new Set<string>();

  for (const p of partidas) {
    if (p.equipeCasaId === p.equipeVisitanteId) return false; // Ninguém enfrenta a si mesmo

    const c1 = contagemJogos.get(p.equipeCasaId);
    const c2 = contagemJogos.get(p.equipeVisitanteId);

    if (c1 === undefined || c2 === undefined) return false; // Time de fora do grupo

    contagemJogos.set(p.equipeCasaId, c1 + 1);
    contagemJogos.set(p.equipeVisitanteId, c2 + 1);

    // Chave única para o confronto (independente de quem é mandante)
    const chaveConfronto = [p.equipeCasaId, p.equipeVisitanteId].sort().join('-vs-');
    if (confrontosVistos.has(chaveConfronto)) return false; // Confronto duplicado
    confrontosVistos.add(chaveConfronto);
  }

  // Garantir que CADA equipe jogou exatamente 2 partidas
  for (const count of contagemJogos.values()) {
    if (count !== 2) return false;
  }

  return true;
}
