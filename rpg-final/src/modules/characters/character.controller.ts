import { Request, Response } from 'express';
import { characterService } from './character.service';

// ─────────────────────────────────────────────
//  CONTROLLER — maneja req y res HTTP
//  Llama al service y devuelve la respuesta
// ─────────────────────────────────────────────

export const characterController = {

  getAll(req: Request, res: Response): void {
    const personajes = characterService.getAll();
    res.json({ total: personajes.length, personajes });
  },

  getById(req: Request, res: Response): void {
    const { data, error } = characterService.getById(Number(req.params.id));
    if (error) { res.status(404).json({ error }); return; }
    res.json(data);
  },

  create(req: Request, res: Response): void {
    const { data, error } = characterService.create(req.body);
    if (error) { res.status(400).json({ error }); return; }
    res.status(201).json(data);
  },

  update(req: Request, res: Response): void {
    const { data, error } = characterService.update(Number(req.params.id), req.body);
    if (error) {
      const status = error.includes('no encontrado') ? 404 : 400;
      res.status(status).json({ error });
      return;
    }
    res.json(data);
  },

  delete(req: Request, res: Response): void {
    const { data, error } = characterService.delete(Number(req.params.id));
    if (error) { res.status(404).json({ error }); return; }
    res.json({ mensaje: `Personaje "${data!.nombre}" eliminado correctamente` });
  },

};
