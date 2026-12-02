import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AppIcon } from '../components/AppIcon';
import { ProgressSummary } from '../components/ProgressSummary';
import { games } from '../data/games';
import { useProgress } from '../context/ProgressContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function PlayPage() {
  useDocumentTitle('Juegos y retos');
  const { progress } = useProgress();

  return (
    <div className="container page">
      <PageHeader
        eyebrow="Jugar"
        title="Juegos y retos"
        intro="Elige una misión. Puedes pedir pistas, reintentar y ver la explicación: equivocarte no te quita puntos."
      />

      <ul className="grid grid-2 plain-list">
        {games.map((game) => {
          const record = progress.games[game.id];
          return (
            <li key={game.id}>
              <article className="card game-tile" aria-labelledby={`${game.id}-t`}>
                <div className="game-tile-head">
                  <span className="benefit-icon tone-bg-primary">
                    <AppIcon name={game.icon} size={28} />
                  </span>
                  <span className="tag">{game.level}</span>
                </div>
                <h2 id={`${game.id}-t`}>{game.title}</h2>
                <p className="tagline">{game.tagline}</p>
                <p>{game.description}</p>
                <p className="meta-row">
                  <span className="meta">{game.questions.length} preguntas</span>
                  {record ? (
                    <span className="status-pill status-done">
                      <Check size={16} aria-hidden="true" /> Mejor resultado: {record.bestScore} de {record.total}
                    </span>
                  ) : (
                    <span className="status-pill status-todo">Aún no jugado</span>
                  )}
                </p>
                <Link to={`/jugar/${game.id}`} className="btn btn-primary">
                  {record ? 'Jugar de nuevo' : 'Empezar'} <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </article>
            </li>
          );
        })}
      </ul>

      <div className="narrow-block">
        <ProgressSummary showCta={false} />
      </div>
    </div>
  );
}
