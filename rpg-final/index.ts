import express from 'express';
import cors from 'cors';
import characterRoutes from './modules/characters/character.routes';
import battleRoutes from './modules/battle/battle.routes';

const app = express();

// ─── Middlewares ────────────────────────────
app.use(express.json());
app.use(cors());

// ─── Rutas ──────────────────────────────────
app.use('/characters', characterRoutes);
app.use('/battle',     battleRoutes);

// ─── Inicio ─────────────────────────────────
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`\n⚔️  RPG API corriendo en http://localhost:${PORT}`);
  console.log('  GET    /characters');
  console.log('  POST   /characters');
  console.log('  GET    /characters/:id');
  console.log('  PUT    /characters/:id');
  console.log('  DELETE /characters/:id');
  console.log('  POST   /battle\n');
});
