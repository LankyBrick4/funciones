/* Tipos compartidos de Funciona! */

export type Tone = 'primary' | 'orange' | 'green' | 'gray';

export interface PlotCurve {
  /** Función a dibujar. Puede devolver NaN/Infinity fuera de su dominio. */
  f: (x: number) => number;
  tone?: Tone;
  dashed?: boolean;
  /** Si se indica, aparece en la leyenda bajo la gráfica. */
  label?: string;
  /** Restringe el trazo a un intervalo [desde, hasta]. */
  domain?: [number, number];
}

export interface PlotPoint {
  x: number;
  y: number;
  open?: boolean;
  tone?: Tone;
  label?: string;
}

export interface PlotSpec {
  curves: PlotCurve[];
  xRange?: [number, number];
  yRange?: [number, number];
  points?: PlotPoint[];
  vlines?: number[];
  hlines?: number[];
}

export interface QuestionOption {
  text: string;
  plot?: PlotSpec;
}

export interface Question {
  id: string;
  prompt: string;
  /** Líneas de una solución (para "Caza de errores"). */
  steps?: string[];
  plot?: PlotSpec;
  options: QuestionOption[];
  correctIndex: number;
  hint: string;
  explanation: string;
  /** Mensaje amable y útil cuando la respuesta es incorrecta. */
  feedbackIncorrect: string;
}

export type IconName =
  | 'search'
  | 'chart'
  | 'scale'
  | 'bug'
  | 'book'
  | 'trending'
  | 'gamepad'
  | 'flask'
  | 'trophy'
  | 'target'
  | 'sparkles'
  | 'flag'
  | 'award'
  | 'crown'
  | 'star'
  | 'route'
  | 'library'
  | 'shapes'
  | 'sigma'
  | 'lightbulb'
  | 'compass';

export type Level = 'Básico' | 'Intermedio' | 'Avanzado';

export interface Game {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: IconName;
  level: Level;
  questions: Question[];
}

export interface LessonExample {
  title: string;
  body: string[];
  table?: string[][];
}

export interface Lesson {
  slug: string;
  order: number;
  title: string;
  summary: string;
  minutes: number;
  level: Level;
  definition: string;
  notation: string[];
  example: LessonExample;
  pitfalls: string[];
  graphLink: string;
  plot?: PlotSpec;
  plotTitle?: string;
  activity: Question;
}

export interface Concept {
  slug: string;
  term: string;
  definition: string;
  notation: string;
  example: string;
  warning: string;
  lessonSlug: string;
  advanced?: boolean;
}

export interface FunctionProperty {
  slug: string;
  title: string;
  definition: string;
  formal: string;
  graphMeaning: string;
  example: string;
  warnings: string[];
  domainNote: string;
  plot: PlotSpec;
  plotTitle: string;
}

export interface Theorem {
  slug: string;
  title: string;
  advanced?: boolean;
  statement: string;
  conditions: string[];
  intuition: string;
  example: string;
  warning: string;
  plot: PlotSpec;
  plotTitle: string;
}

export type ResourceCategory = 'Guías' | 'Errores comunes' | 'Glosario' | 'Consejos de estudio';

export type ResourceBlock =
  | { kind: 'h'; text: string }
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'formula'; text: string };

export interface Resource {
  slug: string;
  title: string;
  category: ResourceCategory;
  summary: string;
  minutes: number;
  tags: string[];
  body: ResourceBlock[];
}

export interface GameRecord {
  bestScore: number;
  total: number;
  plays: number;
}

export interface Progress {
  version: 1;
  xp: number;
  lessonsCompleted: string[];
  /** Claves de recompensas ya entregadas (evita duplicar XP). */
  awarded: string[];
  games: Record<string, GameRecord>;
}

export interface BadgeDef {
  id: string;
  name: string;
  description: string;
  icon: IconName;
  test: (p: Progress) => boolean;
}

export interface BadgeStatus {
  id: string;
  name: string;
  description: string;
  icon: IconName;
  unlocked: boolean;
}

export interface AuthUser {
  name: string;
  email: string;
  demo: true;
}
