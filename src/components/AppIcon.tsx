import {
  Activity,
  Award,
  BookOpen,
  Bug,
  Compass,
  Crown,
  FlaskConical,
  Flag,
  Gamepad2,
  Library,
  Lightbulb,
  Route,
  Scale,
  Search,
  Shapes,
  Sigma,
  Sparkles,
  Star,
  Target,
  Trophy,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import type { IconName } from '../types';

const icons: Record<IconName, LucideIcon> = {
  search: Search,
  chart: Activity,
  scale: Scale,
  bug: Bug,
  book: BookOpen,
  trending: TrendingUp,
  gamepad: Gamepad2,
  flask: FlaskConical,
  trophy: Trophy,
  target: Target,
  sparkles: Sparkles,
  flag: Flag,
  award: Award,
  crown: Crown,
  star: Star,
  route: Route,
  library: Library,
  shapes: Shapes,
  sigma: Sigma,
  lightbulb: Lightbulb,
  compass: Compass,
};

interface AppIconProps {
  name: IconName;
  size?: number;
  className?: string;
}

/** Los iconos son decorativos: siempre van acompañados de texto. */
export function AppIcon({ name, size = 24, className }: AppIconProps) {
  const Icon = icons[name];
  return <Icon size={size} className={className} aria-hidden="true" focusable="false" />;
}
