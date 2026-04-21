import { Router } from 'express';
import { characterController } from './character.controller';

// ─────────────────────────────────────────────
//  ROUTES — define las rutas de personajes
//  (equivalente a student.routes.ts del profe)
// ─────────────────────────────────────────────

const router = Router();

router.get('/',      characterController.getAll);
router.get('/:id',   characterController.getById);
router.post('/',     characterController.create);
router.put('/:id',   characterController.update);
router.delete('/:id', characterController.delete);

export default router;
