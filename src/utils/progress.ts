import type { Progress } from '../types';

export const XP_PER_LEVEL = 100;
export const XP_LESSON = 50;
export const XP_ACTIVITY = 10;
export const XP_QUESTION = 10;
export const XP_GAME = 30;
export const XP_LAB = 15;

export interface LevelInfo {
  level: number;
  xpIntoLevel: number;
  xpForNext: number;
  percent: number;
}

export function levelFromXp(xp: number): LevelInfo {
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const xpIntoLevel = xp % XP_PER_LEVEL;
  return {
    level,
    xpIntoLevel,
    xpForNext: XP_PER_LEVEL - xpIntoLevel,
    percent: Math.round((xpIntoLevel / XP_PER_LEVEL) * 100),
  };
}

export function gamesCompleted(progress: Progress): number {
  return Object.values(progress.games).filter((g) => g.plays > 0).length;
}

export function totalPlays(progress: Progress): number {
  return Object.values(progress.games).reduce((sum, g) => sum + g.plays, 0);
}

/** Avance global = (lecciones + retos distintos completados) / total disponible. */
export function overallPercent(progress: Progress, lessonCount: number, gameCount: number): number {
  const total = lessonCount + gameCount;
  if (total === 0) return 0;
  const done = Math.min(progress.lessonsCompleted.length, lessonCount) + Math.min(gamesCompleted(progress), gameCount);
  return Math.round((done / total) * 100);
}
