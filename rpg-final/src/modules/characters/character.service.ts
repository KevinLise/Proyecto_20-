import { Character, CharacterInput } from '../../utils/types';
import { characterRepository } from './character.repository';

// ─────────────────────────────────────────────
//  SERVICE — lógica de negocio
//  Valida datos y usa el repository para operar
// ─────────────────────────────────────────────

const validateStats = (data: Partial<CharacterInput>): string | null => {
  const stats: Array<keyof Pick<CharacterInput, 'fuerza' | 'agilidad' | 'magia' | 'conocimiento'>> =
    ['fuerza', 'agilidad', 'magia', 'conocimiento'];

  for (const stat of stats) {
    const val = data[stat];
    if (val !== undefined && (typeof val !== 'number' || val < 1 || val > 100)) {
      return `${stat} debe ser un número entre 1 y 100`;
    }
  }
  return null;
};

export const characterService = {

  getAll(): Character[] {
    return characterRepository.findAll();
  },

  getById(id: number): { data?: Character; error?: string } {
    const character = characterRepository.findById(id);
    if (!character) return { error: 'Personaje no encontrado' };
    return { data: character };
  },

  create(body: Partial<CharacterInput>): { data?: Character; error?: string } {
    const { nombre, colorPiel, raza } = body;
    if (!nombre || !colorPiel || !raza) {
      return { error: 'nombre, colorPiel y raza son obligatorios' };
    }

    const statError = validateStats(body);
    if (statError) return { error: statError };

    const input: CharacterInput = {
      nombre,
      colorPiel,
      raza,
      fuerza:      body.fuerza      ?? 50,
      agilidad:    body.agilidad    ?? 50,
      magia:       body.magia       ?? 50,
      conocimiento: body.conocimiento ?? 50,
    };

    return { data: characterRepository.create(input) };
  },

  update(id: number, body: Partial<CharacterInput>): { data?: Character; error?: string } {
    const statError = validateStats(body);
    if (statError) return { error: statError };

    const updated = characterRepository.update(id, body);
    if (!updated) return { error: 'Personaje no encontrado' };
    return { data: updated };
  },

  delete(id: number): { data?: Character; error?: string } {
    const deleted = characterRepository.delete(id);
    if (!deleted) return { error: 'Personaje no encontrado' };
    return { data: deleted };
  },

};
