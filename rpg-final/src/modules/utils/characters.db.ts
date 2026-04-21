import { Character } from './types';

// ─────────────────────────────────────────────
//  BASE DE DATOS EN MEMORIA
//  (equivalente a students.db.ts del profe)
// ─────────────────────────────────────────────

export const charactersDB: Character[] = [
  { id: 1, nombre: 'Aragorn',  colorPiel: 'Claro',  raza: 'Humano', fuerza: 90, agilidad: 75, magia: 20, conocimiento: 80 },
  { id: 2, nombre: 'Gandalf',  colorPiel: 'Pálido', raza: 'Mago',   fuerza: 40, agilidad: 50, magia: 99, conocimiento: 95 },
  { id: 3, nombre: 'Legolas',  colorPiel: 'Claro',  raza: 'Elfo',   fuerza: 70, agilidad: 99, magia: 30, conocimiento: 70 },
];

export let currentId: number = 4;

export const getNextId = (): number => currentId++;
