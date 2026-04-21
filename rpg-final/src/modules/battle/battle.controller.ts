import { Request, Response } from 'express';
import { battleService } from './battle.service';

export const battleController = {

  battle(req: Request, res: Response): void {
    const { character1Id, character2Id } = req.body;

    if (!character1Id || !character2Id) {
      res.status(400).json({ error: 'Se requieren character1Id y character2Id' });
      return;
    }

    const { data, error } = battleService.battle(
      Number(character1Id),
      Number(character2Id)
    );

    if (error) {
      const status = error.includes('no encontrado') ? 404 : 400;
      res.status(status).json({ error });
      return;
    }

    res.json(data);
  },

};
