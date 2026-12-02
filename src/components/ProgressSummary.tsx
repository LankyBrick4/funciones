import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { lessons } from '../data/lessons';
import { games } from '../data/games';
import { gamesCompleted, overallPercent } from '../utils/progress';
import { ProgressBar } from './ProgressBar';

interface ProgressSummaryProps {
  showCta?: boolean;
}

export function ProgressSummary({ showCta = true }: ProgressSummaryProps) {
  const { progress, level } = useProgress();
  const done = progress.lessonsCompleted.length;
  const played = gamesCompleted(progress);
  const percent = overallPercent(progress, lessons.length, games.length);
  const fresh = progress.xp === 0 && done === 0 && played === 0;

  return (
    <section className="card progress-summary" aria-labelledby="progress-summary-title">
      <div className="progress-summary-top">
        <div>
          <h2 id="progress-summary-title" className="card-title">
            Tu progreso
          </h2>
          <p className="muted">
            {fresh
              ? 'Aún no empiezas: ¡cada lección y cada reto suman XP!'
              : `Nivel ${level.level} · te faltan ${level.xpForNext} XP para el siguiente nivel.`}
          </p>
        </div>
        <div className="xp-badge" aria-label={`${progress.xp} puntos de experiencia`}>
          <Sparkles size={18} aria-hidden="true" />
          <strong>{progress.xp}</strong> XP
        </div>
      </div>

      <ProgressBar label="Progreso general" value={percent} valueText={`${percent}%`} />
      <div className="progress-pair">
        <ProgressBar
          label="Lecciones"
          value={done}
          max={lessons.length}
          valueText={`${done} de ${lessons.length}`}
          tone="green"
        />
        <ProgressBar
          label="Retos"
          value={played}
          max={games.length}
          valueText={`${played} de ${games.length}`}
          tone="orange"
        />
      </div>

      {showCta && (
        <div className="cta-row">
          <Link to="/aprender" className="btn btn-secondary">
            {fresh ? 'Empezar la primera lección' : 'Continuar la ruta'}
          </Link>
          <Link to="/perfil" className="btn btn-ghost">
            Ver mi perfil
          </Link>
        </div>
      )}
    </section>
  );
}
