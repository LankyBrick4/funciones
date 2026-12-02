import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { BadgeStatus, Progress } from '../types';
import { badgeStatuses } from '../utils/badges';
import {
  XP_ACTIVITY,
  XP_GAME,
  XP_LAB,
  XP_LESSON,
  XP_QUESTION,
  levelFromXp,
  type LevelInfo,
} from '../utils/progress';
import { clearProgress, emptyProgress, loadProgress, saveProgress } from '../utils/storage';

export interface Toast {
  id: number;
  text: string;
}

interface ProgressContextValue {
  progress: Progress;
  level: LevelInfo;
  badges: BadgeStatus[];
  toasts: Toast[];
  dismissToast: (id: number) => void;
  isLessonDone: (slug: string) => boolean;
  /** Marca o desmarca una lección. El XP solo se entrega la primera vez. */
  toggleLesson: (slug: string) => void;
  /** Registra una respuesta correcta. Devuelve el XP ganado (0 si ya se había premiado). */
  recordQuestion: (key: string, correct: boolean) => number;
  /** Registra el fin de una partida. Devuelve el XP de bonificación ganado. */
  recordGame: (gameId: string, score: number, total: number) => number;
  recordLab: () => void;
  reset: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function award(p: Progress, key: string, xp: number): Progress {
  if (p.awarded.includes(key)) return p;
  return { ...p, xp: p.xp + xp, awarded: [...p.awarded, key] };
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(() => loadProgress());
  const [toasts, setToasts] = useState<Toast[]>([]);
  const current = useRef<Progress>(progress);
  const nextToastId = useRef(1);

  const pushToasts = useCallback((texts: string[]) => {
    if (texts.length === 0) return;
    const created = texts.map((text) => ({ id: nextToastId.current++, text }));
    setToasts((prev) => [...prev, ...created].slice(-4));
    for (const t of created) {
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((x) => x.id !== t.id));
      }, 4500);
    }
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  /** Aplica un cambio, lo guarda y avisa de XP e insignias nuevas. */
  const commit = useCallback(
    (next: Progress) => {
      const prev = current.current;
      if (next === prev) return;
      const before = new Set(badgeStatuses(prev).filter((b) => b.unlocked).map((b) => b.id));
      const messages: string[] = [];
      if (next.xp > prev.xp) messages.push(`+${next.xp - prev.xp} XP`);
      for (const b of badgeStatuses(next)) {
        if (b.unlocked && !before.has(b.id)) messages.push(`Insignia desbloqueada: ${b.name}`);
      }
      current.current = next;
      setProgress(next);
      saveProgress(next);
      pushToasts(messages);
    },
    [pushToasts],
  );

  const isLessonDone = useCallback((slug: string) => progress.lessonsCompleted.includes(slug), [progress]);

  const toggleLesson = useCallback(
    (slug: string) => {
      const p = current.current;
      if (p.lessonsCompleted.includes(slug)) {
        commit({ ...p, lessonsCompleted: p.lessonsCompleted.filter((s) => s !== slug) });
      } else {
        commit(award({ ...p, lessonsCompleted: [...p.lessonsCompleted, slug] }, `lesson:${slug}`, XP_LESSON));
      }
    },
    [commit],
  );

  const recordQuestion = useCallback(
    (key: string, correct: boolean) => {
      if (!correct) return 0;
      const p = current.current;
      const next = award(p, `q:${key}`, key.startsWith('act-') ? XP_ACTIVITY : XP_QUESTION);
      commit(next);
      return next.xp - p.xp;
    },
    [commit],
  );

  const recordGame = useCallback(
    (gameId: string, score: number, total: number) => {
      const p = current.current;
      const old = p.games[gameId];
      const record = {
        total,
        bestScore: Math.max(old && old.total === total ? old.bestScore : 0, score),
        plays: (old?.plays ?? 0) + 1,
      };
      const next = award({ ...p, games: { ...p.games, [gameId]: record } }, `game:${gameId}`, XP_GAME);
      commit(next);
      return next.xp - p.xp;
    },
    [commit],
  );

  const recordLab = useCallback(() => {
    const p = current.current;
    if (p.awarded.includes('lab')) return;
    commit(award(p, 'lab', XP_LAB));
  }, [commit]);

  const reset = useCallback(() => {
    clearProgress();
    const fresh = emptyProgress();
    current.current = fresh;
    setProgress(fresh);
    setToasts([]);
  }, []);

  const level = useMemo(() => levelFromXp(progress.xp), [progress.xp]);
  const badges = useMemo(() => badgeStatuses(progress), [progress]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      level,
      badges,
      toasts,
      dismissToast,
      isLessonDone,
      toggleLesson,
      recordQuestion,
      recordGame,
      recordLab,
      reset,
    }),
    [progress, level, badges, toasts, dismissToast, isLessonDone, toggleLesson, recordQuestion, recordGame, recordLab, reset],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress debe usarse dentro de ProgressProvider');
  return ctx;
}
