import type { BadgeDef, BadgeStatus, Progress } from '../types';
import { gamesCompleted } from './progress';

export const TOTAL_LESSONS = 8;
export const TOTAL_GAMES = 4;

export const BADGES: BadgeDef[] = [
  {
    id: 'primer-paso',
    name: 'Primer paso',
    description: 'Completa tu primera lección.',
    icon: 'flag',
    test: (p) => p.lessonsCompleted.length >= 1,
  },
  {
    id: 'a-medio-camino',
    name: 'A medio camino',
    description: 'Completa 4 lecciones de la ruta.',
    icon: 'route',
    test: (p) => p.lessonsCompleted.length >= 4,
  },
  {
    id: 'ruta-completa',
    name: 'Ruta completa',
    description: 'Completa las 8 lecciones.',
    icon: 'book',
    test: (p) => p.lessonsCompleted.length >= TOTAL_LESSONS,
  },
  {
    id: 'primer-reto',
    name: 'Primer reto',
    description: 'Termina cualquier juego hasta el resultado final.',
    icon: 'gamepad',
    test: (p) => gamesCompleted(p) >= 1,
  },
  {
    id: 'explorador-de-retos',
    name: 'Explorador de retos',
    description: 'Termina los 4 juegos al menos una vez.',
    icon: 'compass',
    test: (p) => gamesCompleted(p) >= TOTAL_GAMES,
  },
  {
    id: 'sin-fallos',
    name: 'Sin fallos',
    description: 'Acierta todas las preguntas de un juego a la primera.',
    icon: 'target',
    test: (p) => Object.values(p.games).some((g) => g.total > 0 && g.bestScore === g.total),
  },
  {
    id: 'laboratorista',
    name: 'Laboratorista',
    description: 'Experimenta con la parábola en el laboratorio de gráficas.',
    icon: 'flask',
    test: (p) => p.awarded.includes('lab'),
  },
  {
    id: 'xp-100',
    name: '100 XP',
    description: 'Reúne 100 puntos de experiencia.',
    icon: 'sparkles',
    test: (p) => p.xp >= 100,
  },
  {
    id: 'xp-300',
    name: '300 XP',
    description: 'Reúne 300 puntos de experiencia.',
    icon: 'star',
    test: (p) => p.xp >= 300,
  },
  {
    id: 'maestro',
    name: 'Maestro de funciones',
    description: 'Reúne 500 puntos de experiencia.',
    icon: 'crown',
    test: (p) => p.xp >= 500,
  },
];

export function badgeStatuses(progress: Progress): BadgeStatus[] {
  return BADGES.map((b) => ({
    id: b.id,
    name: b.name,
    description: b.description,
    icon: b.icon,
    unlocked: b.test(progress),
  }));
}
