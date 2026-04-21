import { Router } from 'express';
import { battleController } from './battle.controller';

const router = Router();

router.post('/', battleController.battle);

export default router;
