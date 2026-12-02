import type { AuthUser, GameRecord, Progress } from '../types';

export const PROGRESS_KEY = 'funciona:progress:v1';
export const USER_KEY = 'funciona:user:v1';

export function emptyProgress(): Progress {
  return { version: 1, xp: 0, lessonsCompleted: [], awarded: [], games: {} };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function cleanNumber(value: unknown, max: number): number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? Math.min(Math.floor(value), max) : 0;
}

function cleanStringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const out: string[] = [];
  for (const item of value) {
    if (typeof item === 'string' && item.length > 0 && item.length <= 120 && !out.includes(item)) {
      out.push(item);
    }
    if (out.length >= 500) break;
  }
  return out;
}

/** Valida cualquier dato leído del navegador: nunca confía en su forma. */
export function sanitizeProgress(raw: unknown): Progress {
  if (!isRecord(raw)) return emptyProgress();
  const games: Record<string, GameRecord> = {};
  if (isRecord(raw.games)) {
    for (const [id, rec] of Object.entries(raw.games)) {
      if (id.length > 60 || !isRecord(rec)) continue;
      const total = cleanNumber(rec.total, 100);
      games[id] = {
        total,
        bestScore: Math.min(cleanNumber(rec.bestScore, 100), total),
        plays: cleanNumber(rec.plays, 100000),
      };
    }
  }
  return {
    version: 1,
    xp: cleanNumber(raw.xp, 1_000_000),
    lessonsCompleted: cleanStringList(raw.lessonsCompleted),
    awarded: cleanStringList(raw.awarded),
    games,
  };
}

export function loadProgress(): Progress {
  try {
    const text = window.localStorage.getItem(PROGRESS_KEY);
    if (!text) return emptyProgress();
    return sanitizeProgress(JSON.parse(text) as unknown);
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(progress: Progress): void {
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    /* Almacenamiento no disponible (modo privado, cuota llena…): la app sigue funcionando. */
  }
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(PROGRESS_KEY);
  } catch {
    /* sin acción */
  }
}

export function loadUser(): AuthUser | null {
  try {
    const text = window.localStorage.getItem(USER_KEY);
    if (!text) return null;
    const raw = JSON.parse(text) as unknown;
    if (!isRecord(raw)) return null;
    const { name, email } = raw;
    if (typeof name !== 'string' || typeof email !== 'string') return null;
    if (name.length === 0 || name.length > 80 || email.length === 0 || email.length > 120) return null;
    return { name, email, demo: true };
  } catch {
    return null;
  }
}

export function saveUser(user: AuthUser | null): void {
  try {
    if (!user) {
      window.localStorage.removeItem(USER_KEY);
      return;
    }
    // Solo nombre y correo de demostración. Nunca contraseñas.
    window.localStorage.setItem(USER_KEY, JSON.stringify({ name: user.name, email: user.email }));
  } catch {
    /* sin acción */
  }
}
