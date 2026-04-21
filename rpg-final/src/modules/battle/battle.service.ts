import { Character, BattleResult } from '../../utils/types';
import { characterRepository } from '../characters/character.repository';

// ─────────────────────────────────────────────
//  BATTLE SERVICE — lógica de combate por rondas
//
//  HP inicial   = 100 + (fuerza × 2)
//  Daño físico  = fuerza × 0.8  + random(0-5)  → rondas impares
//  Daño mágico  = magia  × 0.7  + random(0-5)  → rondas pares
//  Bonus        = conocimiento × 0.3
//  Evasión      = 35% × (agilidad / 100)
//  Máx. rondas  = 20 → empate
// ─────────────────────────────────────────────

const simularCombate = (a: Character, b: Character): BattleResult => {
  let hpA = 100 + a.fuerza * 2;
  let hpB = 100 + b.fuerza * 2;
  const log: string[] = [];

  for (let ronda = 1; ronda <= 20; ronda++) {

    // Ataque de A sobre B
    const esquivaB = Math.random() < (b.agilidad / 100) * 0.35;
    if (esquivaB) {
      log.push(`Ronda ${ronda}: ${b.nombre} esquivó el ataque de ${a.nombre}!`);
    } else {
      const daño = Math.round(
        (ronda % 2 === 0 ? a.magia * 0.7 : a.fuerza * 0.8) +
        Math.random() * 5 + a.conocimiento * 0.3
      );
      hpB -= daño;
      log.push(`Ronda ${ronda}: ${a.nombre} inflige ${daño} de daño → HP ${b.nombre}: ${Math.max(hpB, 0)}`);
    }

    if (hpB <= 0) return {
      resultado: 'VICTORIA', ganador: a.nombre, perdedor: b.nombre,
      rondas: ronda, hpRestanteGanador: Math.max(hpA, 0),
      resumen: `${a.nombre} venció a ${b.nombre} en ${ronda} ronda(s) con ${Math.max(hpA, 0)} HP restante.`,
      log,
    };

    // Ataque de B sobre A
    const esquivaA = Math.random() < (a.agilidad / 100) * 0.35;
    if (esquivaA) {
      log.push(`Ronda ${ronda}: ${a.nombre} esquivó el ataque de ${b.nombre}!`);
    } else {
      const daño = Math.round(
        (ronda % 2 === 0 ? b.magia * 0.7 : b.fuerza * 0.8) +
        Math.random() * 5 + b.conocimiento * 0.3
      );
      hpA -= daño;
      log.push(`Ronda ${ronda}: ${b.nombre} inflige ${daño} de daño → HP ${a.nombre}: ${Math.max(hpA, 0)}`);
    }

    if (hpA <= 0) return {
      resultado: 'VICTORIA', ganador: b.nombre, perdedor: a.nombre,
      rondas: ronda, hpRestanteGanador: Math.max(hpB, 0),
      resumen: `${b.nombre} venció a ${a.nombre} en ${ronda} ronda(s) con ${Math.max(hpB, 0)} HP restante.`,
      log,
    };
  }

  return {
    resultado: 'EMPATE', rondas: 20,
    hpRestante: { [a.nombre]: Math.max(hpA, 0), [b.nombre]: Math.max(hpB, 0) },
    resumen: `La batalla entre ${a.nombre} y ${b.nombre} terminó en empate tras 20 rondas.`,
    log,
  };
};

export const battleService = {

  battle(id1: number, id2: number): { data?: BattleResult; error?: string } {
    if (id1 === id2) return { error: 'Un personaje no puede luchar contra sí mismo' };

    const c1 = characterRepository.findById(id1);
    const c2 = characterRepository.findById(id2);

    if (!c1 || !c2) return { error: 'Uno o ambos personajes no encontrados' };

    return { data: simularCombate(c1, c2) };
  },

};
