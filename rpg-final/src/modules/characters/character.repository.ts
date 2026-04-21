import { Character, CharacterInput } from '../../utils/types';
import { charactersDB, getNextId } from '../../utils/characters.db';

// ─────────────────────────────────────────────
//  REPOSITORY — acceso directo a los datos
//  Solo hace operaciones sobre la "base de datos"
// ─────────────────────────────────────────────

export const characterRepository = {

  findAll(): Character[] {
    return charactersDB;
  },

  findById(id: number): Character | undefined {
    return charactersDB.find(c => c.id === id);
  },

  create(data: CharacterInput): Character {
    const newCharacter: Character = { id: getNextId(), ...data };
    charactersDB.push(newCharacter);
    return newCharacter;
  },

  update(id: number, data: Partial<CharacterInput>): Character | undefined {
    const index = charactersDB.findIndex(c => c.id === id);
    if (index === -1) return undefined;
    charactersDB[index] = { ...charactersDB[index], ...data };
    return charactersDB[index];
  },

  delete(id: number): Character | undefined {
    const index = charactersDB.findIndex(c => c.id === id);
    if (index === -1) return undefined;
    const [deleted] = charactersDB.splice(index, 1);
    return deleted;
  },

};
