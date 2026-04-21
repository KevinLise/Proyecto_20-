// ─────────────────────────────────────────────
//  TIPOS E INTERFACES — RPG API
// ─────────────────────────────────────────────

export interface Character {
  id: number;
  nombre: string;
  colorPiel: string;
  raza: string;
  fuerza: number;
  agilidad: number;
  magia: number;
  conocimiento: number;
}

export type CharacterInput = Omit<Character, 'id'>;

export interface BattleResult {
  resultado: 'VICTORIA' | 'EMPATE';
  ganador?: string;
  perdedor?: string;
  rondas: number;
  hpRestanteGanador?: number;
  hpRestante?: { [nombre: string]: number };
  resumen: string;
  log: string[];
}
